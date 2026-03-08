import { useCallback, useEffect, useMemo, useState } from 'react';
import { adminApi, authApi } from '../api/client';

const tabs = [
  'overview',
  'site',
  'sections',
  'team',
  'gallery',
  'workshops',
  'posts',
  'registrations',
];

const initialSectionForm = {
  key: '',
  title: '',
  subtitle: '',
  description: '',
  image: '',
  ctaText: '',
  displayOrder: 0,
  highlightsText: '',
  cardsText: '',
};

const initialTeamForm = {
  name: '',
  role: '',
  bio: '',
  image: '',
  displayOrder: 0,
};

const initialGalleryForm = {
  title: '',
  category: 'General',
  description: '',
  image: '',
  eventDate: '',
  isFeatured: false,
};

const initialWorkshopForm = {
  title: '',
  summary: '',
  description: '',
  venue: '',
  scheduleDate: '',
  seats: 20,
  image: '',
  isActive: true,
};

const initialPostForm = {
  title: '',
  excerpt: '',
  content: '',
  image: '',
  tags: '',
  isPublished: true,
};

const emptySiteConfig = {
  organizationName: '',
  tagline: '',
  founder: '',
  contactPhone: '',
  contactEmail: '',
  instagram: '',
  logo: '',
  heroTitle: '',
  heroSubtitle: '',
  heroImage: '',
  registrationIntro: '',
};

const toDateInput = (value) => {
  if (!value) return '';
  try {
    return new Date(value).toISOString().slice(0, 10);
  } catch {
    return '';
  }
};

function AdminPortal() {
  const [token, setToken] = useState(
    localStorage.getItem('limitless-admin-token') || ''
  );
  const [admin, setAdmin] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  const [summary, setSummary] = useState({});
  const [siteConfig, setSiteConfig] = useState(emptySiteConfig);
  const [sections, setSections] = useState([]);
  const [team, setTeam] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [workshops, setWorkshops] = useState([]);
  const [posts, setPosts] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  const [sectionForm, setSectionForm] = useState(initialSectionForm);
  const [sectionEditingId, setSectionEditingId] = useState('');
  const [teamForm, setTeamForm] = useState(initialTeamForm);
  const [teamEditingId, setTeamEditingId] = useState('');
  const [galleryForm, setGalleryForm] = useState(initialGalleryForm);
  const [galleryEditingId, setGalleryEditingId] = useState('');
  const [workshopForm, setWorkshopForm] = useState(initialWorkshopForm);
  const [workshopEditingId, setWorkshopEditingId] = useState('');
  const [postForm, setPostForm] = useState(initialPostForm);
  const [postEditingId, setPostEditingId] = useState('');

  const isAuthenticated = useMemo(() => Boolean(token), [token]);

  const clearFeedback = useCallback(() => {
    setError('');
    setMessage('');
  }, []);

  const handleAuthError = useCallback((err) => {
    if (err?.response?.status === 401) {
      setToken('');
      setAdmin(null);
      localStorage.removeItem('limitless-admin-token');
      setError('Session expired. Please login again.');
      return true;
    }
    return false;
  }, []);

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    clearFeedback();

    try {
      const responses = await Promise.allSettled([
        authApi.me(),
        adminApi.getSummary(),
        adminApi.getSiteConfig(),
        adminApi.listSections(),
        adminApi.listTeam(),
        adminApi.listGallery(),
        adminApi.listWorkshops(),
        adminApi.listPosts(),
        adminApi.listRegistrations(),
      ]);

      const meRes = responses[0];
      if (meRes.status !== 'fulfilled') {
        throw meRes.reason;
      }

      setAdmin(meRes.value.data);
      setSummary(
        responses[1].status === 'fulfilled' ? responses[1].value.data : {}
      );
      setSiteConfig(
        responses[2].status === 'fulfilled' ? responses[2].value.data : emptySiteConfig
      );
      setSections(
        responses[3].status === 'fulfilled' ? responses[3].value.data : []
      );
      setTeam(responses[4].status === 'fulfilled' ? responses[4].value.data : []);
      setGallery(
        responses[5].status === 'fulfilled' ? responses[5].value.data : []
      );
      setWorkshops(
        responses[6].status === 'fulfilled' ? responses[6].value.data : []
      );
      setPosts(responses[7].status === 'fulfilled' ? responses[7].value.data : []);
      setRegistrations(
        responses[8].status === 'fulfilled' ? responses[8].value.data : []
      );
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to load admin data.');
      }
    } finally {
      setLoading(false);
    }
  }, [clearFeedback, handleAuthError]);

  useEffect(() => {
    if (token) {
      loadDashboardData();
    }
  }, [token, loadDashboardData]);

  const handleLogin = async (event) => {
    event.preventDefault();
    clearFeedback();
    setLoading(true);

    try {
      const { data } = await authApi.login(loginForm);
      localStorage.setItem('limitless-admin-token', data.token);
      setToken(data.token);
      setAdmin(data.admin);
      setMessage('Login successful.');
    } catch (err) {
      if (!err?.response) {
        setError(
          'Admin API is unreachable. Configure VITE_API_URL for production and ensure backend CORS allows your domain.'
        );
      } else {
        setError(err?.response?.data?.message || 'Invalid login credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('limitless-admin-token');
    setToken('');
    setAdmin(null);
    clearFeedback();
  };

  const uploadImageAndSet = async (file, setter, fieldName) => {
    if (!file) return;

    clearFeedback();
    setLoading(true);
    try {
      const { data } = await adminApi.uploadImage(file);
      setter((prev) => ({ ...prev, [fieldName]: data.filePath }));
      setMessage('Image uploaded successfully.');
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Image upload failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const saveSiteConfig = async () => {
    clearFeedback();
    setLoading(true);
    try {
      await adminApi.saveSiteConfig(siteConfig);
      setMessage('Site configuration updated.');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to save site config.');
      }
    } finally {
      setLoading(false);
    }
  };

  const buildSectionPayload = () => {
    const highlights = sectionForm.highlightsText
      .split('\n')
      .map((entry) => entry.trim())
      .filter(Boolean);

    const cards = sectionForm.cardsText
      .split('\n')
      .map((line) => {
        const [title, ...rest] = line.split('|');
        const description = rest.join('|').trim();
        return { title: title?.trim(), description };
      })
      .filter((card) => card.title && card.description);

    return {
      key: sectionForm.key,
      title: sectionForm.title,
      subtitle: sectionForm.subtitle,
      description: sectionForm.description,
      image: sectionForm.image,
      ctaText: sectionForm.ctaText,
      displayOrder: Number(sectionForm.displayOrder || 0),
      highlights,
      cards,
    };
  };

  const submitSection = async (event) => {
    event.preventDefault();
    clearFeedback();
    setLoading(true);
    try {
      const payload = buildSectionPayload();
      if (sectionEditingId) {
        await adminApi.updateSection(sectionEditingId, payload);
        setMessage('Section updated.');
      } else {
        await adminApi.createSection(payload);
        setMessage('Section created.');
      }
      setSectionForm(initialSectionForm);
      setSectionEditingId('');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to save section.');
      }
    } finally {
      setLoading(false);
    }
  };

  const editSection = (item) => {
    setSectionEditingId(item._id);
    setSectionForm({
      key: item.key,
      title: item.title,
      subtitle: item.subtitle || '',
      description: item.description || '',
      image: item.image || '',
      ctaText: item.ctaText || '',
      displayOrder: item.displayOrder || 0,
      highlightsText: (item.highlights || []).join('\n'),
      cardsText: (item.cards || [])
        .map((card) => `${card.title}|${card.description}`)
        .join('\n'),
    });
    setActiveTab('sections');
  };

  const removeSection = async (id) => {
    if (!window.confirm('Delete this section?')) return;
    clearFeedback();
    setLoading(true);
    try {
      await adminApi.deleteSection(id);
      setMessage('Section deleted.');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to delete section.');
      }
    } finally {
      setLoading(false);
    }
  };

  const submitTeam = async (event) => {
    event.preventDefault();
    clearFeedback();
    setLoading(true);
    try {
      const payload = {
        ...teamForm,
        displayOrder: Number(teamForm.displayOrder || 0),
      };

      if (teamEditingId) {
        await adminApi.updateTeam(teamEditingId, payload);
        setMessage('Team member updated.');
      } else {
        await adminApi.createTeam(payload);
        setMessage('Team member created.');
      }

      setTeamForm(initialTeamForm);
      setTeamEditingId('');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to save team member.');
      }
    } finally {
      setLoading(false);
    }
  };

  const editTeam = (item) => {
    setTeamEditingId(item._id);
    setTeamForm({
      name: item.name || '',
      role: item.role || '',
      bio: item.bio || '',
      image: item.image || '',
      displayOrder: item.displayOrder || 0,
    });
    setActiveTab('team');
  };

  const removeTeam = async (id) => {
    if (!window.confirm('Delete this team member?')) return;
    clearFeedback();
    setLoading(true);
    try {
      await adminApi.deleteTeam(id);
      setMessage('Team member deleted.');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to delete team member.');
      }
    } finally {
      setLoading(false);
    }
  };

  const submitGallery = async (event) => {
    event.preventDefault();
    clearFeedback();
    setLoading(true);
    try {
      const payload = {
        ...galleryForm,
        eventDate: galleryForm.eventDate || new Date().toISOString(),
      };

      if (galleryEditingId) {
        await adminApi.updateGallery(galleryEditingId, payload);
        setMessage('Gallery item updated.');
      } else {
        await adminApi.createGallery(payload);
        setMessage('Gallery item created.');
      }

      setGalleryForm(initialGalleryForm);
      setGalleryEditingId('');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to save gallery item.');
      }
    } finally {
      setLoading(false);
    }
  };

  const editGallery = (item) => {
    setGalleryEditingId(item._id);
    setGalleryForm({
      title: item.title || '',
      category: item.category || 'General',
      description: item.description || '',
      image: item.image || '',
      eventDate: toDateInput(item.eventDate),
      isFeatured: item.isFeatured || false,
    });
    setActiveTab('gallery');
  };

  const removeGallery = async (id) => {
    if (!window.confirm('Delete this gallery item?')) return;
    clearFeedback();
    setLoading(true);
    try {
      await adminApi.deleteGallery(id);
      setMessage('Gallery item deleted.');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to delete gallery item.');
      }
    } finally {
      setLoading(false);
    }
  };

  const submitWorkshop = async (event) => {
    event.preventDefault();
    clearFeedback();
    setLoading(true);
    try {
      const payload = {
        ...workshopForm,
        seats: Number(workshopForm.seats || 0),
      };

      if (workshopEditingId) {
        await adminApi.updateWorkshop(workshopEditingId, payload);
        setMessage('Workshop updated.');
      } else {
        await adminApi.createWorkshop(payload);
        setMessage('Workshop created.');
      }

      setWorkshopForm(initialWorkshopForm);
      setWorkshopEditingId('');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to save workshop.');
      }
    } finally {
      setLoading(false);
    }
  };

  const editWorkshop = (item) => {
    setWorkshopEditingId(item._id);
    setWorkshopForm({
      title: item.title || '',
      summary: item.summary || '',
      description: item.description || '',
      venue: item.venue || '',
      scheduleDate: item.scheduleDate ? new Date(item.scheduleDate).toISOString().slice(0, 16) : '',
      seats: item.seats || 0,
      image: item.image || '',
      isActive: item.isActive ?? true,
    });
    setActiveTab('workshops');
  };

  const removeWorkshop = async (id) => {
    if (!window.confirm('Delete this workshop?')) return;
    clearFeedback();
    setLoading(true);
    try {
      await adminApi.deleteWorkshop(id);
      setMessage('Workshop deleted.');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to delete workshop.');
      }
    } finally {
      setLoading(false);
    }
  };

  const submitPost = async (event) => {
    event.preventDefault();
    clearFeedback();
    setLoading(true);
    try {
      const payload = {
        ...postForm,
        tags: postForm.tags,
      };

      if (postEditingId) {
        await adminApi.updatePost(postEditingId, payload);
        setMessage('Post updated.');
      } else {
        await adminApi.createPost(payload);
        setMessage('Post created.');
      }

      setPostForm(initialPostForm);
      setPostEditingId('');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to save post.');
      }
    } finally {
      setLoading(false);
    }
  };

  const editPost = (item) => {
    setPostEditingId(item._id);
    setPostForm({
      title: item.title || '',
      excerpt: item.excerpt || '',
      content: item.content || '',
      image: item.image || '',
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags || '',
      isPublished: item.isPublished ?? true,
    });
    setActiveTab('posts');
  };

  const removePost = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    clearFeedback();
    setLoading(true);
    try {
      await adminApi.deletePost(id);
      setMessage('Post deleted.');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to delete post.');
      }
    } finally {
      setLoading(false);
    }
  };

  const updateRegistration = async (id, status) => {
    clearFeedback();
    setLoading(true);
    try {
      await adminApi.updateRegistrationStatus(id, status);
      setMessage('Registration status updated.');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(
          err?.response?.data?.message || 'Failed to update registration status.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const removeRegistration = async (id) => {
    if (!window.confirm('Delete this registration entry?')) return;
    clearFeedback();
    setLoading(true);
    try {
      await adminApi.deleteRegistration(id);
      setMessage('Registration deleted.');
      await loadDashboardData();
    } catch (err) {
      if (!handleAuthError(err)) {
        setError(err?.response?.data?.message || 'Failed to delete registration.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="admin-auth-page">
        <form className="admin-auth-card" onSubmit={handleLogin}>
          <h1>Limitless Art Admin</h1>
          <p>Login to manage sections, posts, workshops, gallery, and registrations.</p>

          <label>
            Email
            <input
              type="email"
              value={loginForm.email}
              onChange={(event) =>
                setLoginForm((prev) => ({ ...prev, email: event.target.value }))
              }
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={loginForm.password}
              onChange={(event) =>
                setLoginForm((prev) => ({ ...prev, password: event.target.value }))
              }
              required
            />
          </label>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>

          {error ? <p className="feedback error">{error}</p> : null}
          {message ? <p className="feedback success">{message}</p> : null}
        </form>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <div>
          <h2>Admin</h2>
          <p>{admin?.name || admin?.email}</p>
        </div>

        <nav>
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={activeTab === tab ? 'active' : ''}
            >
              {tab}
            </button>
          ))}
        </nav>

        <button type="button" className="btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <section className="admin-content">
        <header className="admin-header">
          <h1>{activeTab}</h1>
          <button type="button" className="btn-secondary" onClick={loadDashboardData}>
            Refresh Data
          </button>
        </header>

        {loading ? <p className="feedback">Saving/loading data...</p> : null}
        {error ? <p className="feedback error">{error}</p> : null}
        {message ? <p className="feedback success">{message}</p> : null}

        {activeTab === 'overview' ? (
          <div className="admin-grid stats">
            <article>
              <h3>Posts</h3>
              <p>{summary.posts || 0}</p>
            </article>
            <article>
              <h3>Workshops</h3>
              <p>{summary.workshops || 0}</p>
            </article>
            <article>
              <h3>Gallery</h3>
              <p>{summary.gallery || 0}</p>
            </article>
            <article>
              <h3>Team</h3>
              <p>{summary.team || 0}</p>
            </article>
            <article>
              <h3>Sections</h3>
              <p>{summary.sections || 0}</p>
            </article>
            <article>
              <h3>Registrations</h3>
              <p>{summary.registrations || 0}</p>
            </article>
          </div>
        ) : null}

        {activeTab === 'site' ? (
          <div className="admin-stack">
            <form className="admin-form" onSubmit={(e) => e.preventDefault()}>
              <h3>Site Configuration</h3>
              <div className="admin-grid form-grid-2">
                <label>
                  Organization Name
                  <input
                    value={siteConfig.organizationName || ''}
                    onChange={(event) =>
                      setSiteConfig((prev) => ({
                        ...prev,
                        organizationName: event.target.value,
                      }))
                    }
                  />
                </label>
                <label>
                  Founder
                  <input
                    value={siteConfig.founder || ''}
                    onChange={(event) =>
                      setSiteConfig((prev) => ({ ...prev, founder: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Tagline
                  <input
                    value={siteConfig.tagline || ''}
                    onChange={(event) =>
                      setSiteConfig((prev) => ({ ...prev, tagline: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Contact Phone
                  <input
                    value={siteConfig.contactPhone || ''}
                    onChange={(event) =>
                      setSiteConfig((prev) => ({
                        ...prev,
                        contactPhone: event.target.value,
                      }))
                    }
                  />
                </label>
                <label>
                  Contact Email
                  <input
                    type="email"
                    value={siteConfig.contactEmail || ''}
                    onChange={(event) =>
                      setSiteConfig((prev) => ({
                        ...prev,
                        contactEmail: event.target.value,
                      }))
                    }
                  />
                </label>
                <label>
                  Instagram
                  <input
                    value={siteConfig.instagram || ''}
                    onChange={(event) =>
                      setSiteConfig((prev) => ({ ...prev, instagram: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Logo URL
                  <input
                    value={siteConfig.logo || ''}
                    onChange={(event) =>
                      setSiteConfig((prev) => ({ ...prev, logo: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Hero Image URL
                  <input
                    value={siteConfig.heroImage || ''}
                    onChange={(event) =>
                      setSiteConfig((prev) => ({ ...prev, heroImage: event.target.value }))
                    }
                  />
                </label>
              </div>

              <label>
                Hero Title
                <input
                  value={siteConfig.heroTitle || ''}
                  onChange={(event) =>
                    setSiteConfig((prev) => ({ ...prev, heroTitle: event.target.value }))
                  }
                />
              </label>

              <label>
                Hero Subtitle
                <textarea
                  rows="3"
                  value={siteConfig.heroSubtitle || ''}
                  onChange={(event) =>
                    setSiteConfig((prev) => ({
                      ...prev,
                      heroSubtitle: event.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Registration Intro
                <textarea
                  rows="3"
                  value={siteConfig.registrationIntro || ''}
                  onChange={(event) =>
                    setSiteConfig((prev) => ({
                      ...prev,
                      registrationIntro: event.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Upload Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(event) =>
                    uploadImageAndSet(
                      event.target.files?.[0],
                      setSiteConfig,
                      'heroImage'
                    )
                  }
                />
              </label>

              <button type="button" className="btn-primary" onClick={saveSiteConfig}>
                Save Site Configuration
              </button>
            </form>
          </div>
        ) : null}

        {activeTab === 'sections' ? (
          <div className="admin-stack">
            <form className="admin-form" onSubmit={submitSection}>
              <h3>{sectionEditingId ? 'Edit Section' : 'Add Section'}</h3>
              <div className="admin-grid form-grid-2">
                <label>
                  Key
                  <input
                    value={sectionForm.key}
                    onChange={(event) =>
                      setSectionForm((prev) => ({ ...prev, key: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Display Order
                  <input
                    type="number"
                    value={sectionForm.displayOrder}
                    onChange={(event) =>
                      setSectionForm((prev) => ({
                        ...prev,
                        displayOrder: event.target.value,
                      }))
                    }
                  />
                </label>
              </div>

              <label>
                Title
                <input
                  value={sectionForm.title}
                  onChange={(event) =>
                    setSectionForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                  required
                />
              </label>

              <label>
                Subtitle
                <input
                  value={sectionForm.subtitle}
                  onChange={(event) =>
                    setSectionForm((prev) => ({ ...prev, subtitle: event.target.value }))
                  }
                />
              </label>

              <label>
                Description
                <textarea
                  rows="4"
                  value={sectionForm.description}
                  onChange={(event) =>
                    setSectionForm((prev) => ({
                      ...prev,
                      description: event.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Image URL
                <input
                  value={sectionForm.image}
                  onChange={(event) =>
                    setSectionForm((prev) => ({ ...prev, image: event.target.value }))
                  }
                />
              </label>

              <label>
                CTA Text
                <input
                  value={sectionForm.ctaText}
                  onChange={(event) =>
                    setSectionForm((prev) => ({ ...prev, ctaText: event.target.value }))
                  }
                />
              </label>

              <label>
                Highlights (one per line)
                <textarea
                  rows="4"
                  value={sectionForm.highlightsText}
                  onChange={(event) =>
                    setSectionForm((prev) => ({
                      ...prev,
                      highlightsText: event.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Cards (format: title|description on each line)
                <textarea
                  rows="6"
                  value={sectionForm.cardsText}
                  onChange={(event) =>
                    setSectionForm((prev) => ({
                      ...prev,
                      cardsText: event.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Upload Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(event) =>
                    uploadImageAndSet(
                      event.target.files?.[0],
                      setSectionForm,
                      'image'
                    )
                  }
                />
              </label>

              <div className="row-actions">
                <button className="btn-primary" type="submit">
                  {sectionEditingId ? 'Update Section' : 'Add Section'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setSectionForm(initialSectionForm);
                    setSectionEditingId('');
                  }}
                >
                  Reset
                </button>
              </div>
            </form>

            <div className="admin-list">
              {sections.map((item) => (
                <article key={item._id} className="admin-list-item">
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.key}</p>
                  </div>
                  <div className="row-actions">
                    <button className="btn-secondary" onClick={() => editSection(item)}>
                      Edit
                    </button>
                    <button className="btn-danger" onClick={() => removeSection(item._id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === 'team' ? (
          <div className="admin-stack">
            <form className="admin-form" onSubmit={submitTeam}>
              <h3>{teamEditingId ? 'Edit Team Member' : 'Add Team Member'}</h3>
              <div className="admin-grid form-grid-2">
                <label>
                  Name
                  <input
                    value={teamForm.name}
                    onChange={(event) =>
                      setTeamForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Role
                  <input
                    value={teamForm.role}
                    onChange={(event) =>
                      setTeamForm((prev) => ({ ...prev, role: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Image URL
                  <input
                    value={teamForm.image}
                    onChange={(event) =>
                      setTeamForm((prev) => ({ ...prev, image: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Display Order
                  <input
                    type="number"
                    value={teamForm.displayOrder}
                    onChange={(event) =>
                      setTeamForm((prev) => ({
                        ...prev,
                        displayOrder: event.target.value,
                      }))
                    }
                  />
                </label>
              </div>

              <label>
                Bio
                <textarea
                  rows="4"
                  value={teamForm.bio}
                  onChange={(event) =>
                    setTeamForm((prev) => ({ ...prev, bio: event.target.value }))
                  }
                />
              </label>

              <label>
                Upload Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(event) =>
                    uploadImageAndSet(event.target.files?.[0], setTeamForm, 'image')
                  }
                />
              </label>

              <div className="row-actions">
                <button className="btn-primary" type="submit">
                  {teamEditingId ? 'Update Team Member' : 'Add Team Member'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setTeamForm(initialTeamForm);
                    setTeamEditingId('');
                  }}
                >
                  Reset
                </button>
              </div>
            </form>

            <div className="admin-list">
              {team.map((item) => (
                <article key={item._id} className="admin-list-item">
                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.role}</p>
                  </div>
                  <div className="row-actions">
                    <button className="btn-secondary" onClick={() => editTeam(item)}>
                      Edit
                    </button>
                    <button className="btn-danger" onClick={() => removeTeam(item._id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === 'gallery' ? (
          <div className="admin-stack">
            <form className="admin-form" onSubmit={submitGallery}>
              <h3>{galleryEditingId ? 'Edit Gallery Item' : 'Add Gallery Item'}</h3>
              <div className="admin-grid form-grid-2">
                <label>
                  Title
                  <input
                    value={galleryForm.title}
                    onChange={(event) =>
                      setGalleryForm((prev) => ({ ...prev, title: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Category
                  <input
                    value={galleryForm.category}
                    onChange={(event) =>
                      setGalleryForm((prev) => ({
                        ...prev,
                        category: event.target.value,
                      }))
                    }
                  />
                </label>
                <label>
                  Image URL
                  <input
                    value={galleryForm.image}
                    onChange={(event) =>
                      setGalleryForm((prev) => ({ ...prev, image: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Event Date
                  <input
                    type="date"
                    value={galleryForm.eventDate}
                    onChange={(event) =>
                      setGalleryForm((prev) => ({
                        ...prev,
                        eventDate: event.target.value,
                      }))
                    }
                  />
                </label>
              </div>

              <label>
                Description
                <textarea
                  rows="4"
                  value={galleryForm.description}
                  onChange={(event) =>
                    setGalleryForm((prev) => ({
                      ...prev,
                      description: event.target.value,
                    }))
                  }
                />
              </label>

              <label className="inline-check">
                <input
                  type="checkbox"
                  checked={galleryForm.isFeatured}
                  onChange={(event) =>
                    setGalleryForm((prev) => ({
                      ...prev,
                      isFeatured: event.target.checked,
                    }))
                  }
                />
                Featured
              </label>

              <label>
                Upload Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(event) =>
                    uploadImageAndSet(
                      event.target.files?.[0],
                      setGalleryForm,
                      'image'
                    )
                  }
                />
              </label>

              <div className="row-actions">
                <button className="btn-primary" type="submit">
                  {galleryEditingId ? 'Update Gallery Item' : 'Add Gallery Item'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setGalleryForm(initialGalleryForm);
                    setGalleryEditingId('');
                  }}
                >
                  Reset
                </button>
              </div>
            </form>

            <div className="admin-list">
              {gallery.map((item) => (
                <article key={item._id} className="admin-list-item">
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.category}</p>
                  </div>
                  <div className="row-actions">
                    <button className="btn-secondary" onClick={() => editGallery(item)}>
                      Edit
                    </button>
                    <button className="btn-danger" onClick={() => removeGallery(item._id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === 'workshops' ? (
          <div className="admin-stack">
            <form className="admin-form" onSubmit={submitWorkshop}>
              <h3>{workshopEditingId ? 'Edit Workshop' : 'Add Workshop'}</h3>
              <div className="admin-grid form-grid-2">
                <label>
                  Title
                  <input
                    value={workshopForm.title}
                    onChange={(event) =>
                      setWorkshopForm((prev) => ({ ...prev, title: event.target.value }))
                    }
                    required
                  />
                </label>
                <label>
                  Venue
                  <input
                    value={workshopForm.venue}
                    onChange={(event) =>
                      setWorkshopForm((prev) => ({ ...prev, venue: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Schedule Date
                  <input
                    type="datetime-local"
                    value={workshopForm.scheduleDate}
                    onChange={(event) =>
                      setWorkshopForm((prev) => ({
                        ...prev,
                        scheduleDate: event.target.value,
                      }))
                    }
                    required
                  />
                </label>
                <label>
                  Seats
                  <input
                    type="number"
                    min="1"
                    value={workshopForm.seats}
                    onChange={(event) =>
                      setWorkshopForm((prev) => ({ ...prev, seats: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Image URL
                  <input
                    value={workshopForm.image}
                    onChange={(event) =>
                      setWorkshopForm((prev) => ({ ...prev, image: event.target.value }))
                    }
                  />
                </label>
                <label className="inline-check">
                  <input
                    type="checkbox"
                    checked={workshopForm.isActive}
                    onChange={(event) =>
                      setWorkshopForm((prev) => ({
                        ...prev,
                        isActive: event.target.checked,
                      }))
                    }
                  />
                  Active
                </label>
              </div>

              <label>
                Summary
                <textarea
                  rows="3"
                  value={workshopForm.summary}
                  onChange={(event) =>
                    setWorkshopForm((prev) => ({
                      ...prev,
                      summary: event.target.value,
                    }))
                  }
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  rows="4"
                  value={workshopForm.description}
                  onChange={(event) =>
                    setWorkshopForm((prev) => ({
                      ...prev,
                      description: event.target.value,
                    }))
                  }
                />
              </label>

              <label>
                Upload Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(event) =>
                    uploadImageAndSet(
                      event.target.files?.[0],
                      setWorkshopForm,
                      'image'
                    )
                  }
                />
              </label>

              <div className="row-actions">
                <button className="btn-primary" type="submit">
                  {workshopEditingId ? 'Update Workshop' : 'Add Workshop'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setWorkshopForm(initialWorkshopForm);
                    setWorkshopEditingId('');
                  }}
                >
                  Reset
                </button>
              </div>
            </form>

            <div className="admin-list">
              {workshops.map((item) => (
                <article key={item._id} className="admin-list-item">
                  <div>
                    <h4>{item.title}</h4>
                    <p>{new Date(item.scheduleDate).toLocaleString()}</p>
                  </div>
                  <div className="row-actions">
                    <button className="btn-secondary" onClick={() => editWorkshop(item)}>
                      Edit
                    </button>
                    <button className="btn-danger" onClick={() => removeWorkshop(item._id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === 'posts' ? (
          <div className="admin-stack">
            <form className="admin-form" onSubmit={submitPost}>
              <h3>{postEditingId ? 'Edit Post' : 'Add Post'}</h3>

              <label>
                Title
                <input
                  value={postForm.title}
                  onChange={(event) =>
                    setPostForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                  required
                />
              </label>

              <label>
                Excerpt
                <textarea
                  rows="2"
                  value={postForm.excerpt}
                  onChange={(event) =>
                    setPostForm((prev) => ({ ...prev, excerpt: event.target.value }))
                  }
                />
              </label>

              <label>
                Content
                <textarea
                  rows="5"
                  value={postForm.content}
                  onChange={(event) =>
                    setPostForm((prev) => ({ ...prev, content: event.target.value }))
                  }
                  required
                />
              </label>

              <div className="admin-grid form-grid-2">
                <label>
                  Image URL
                  <input
                    value={postForm.image}
                    onChange={(event) =>
                      setPostForm((prev) => ({ ...prev, image: event.target.value }))
                    }
                  />
                </label>
                <label>
                  Tags (comma separated)
                  <input
                    value={postForm.tags}
                    onChange={(event) =>
                      setPostForm((prev) => ({ ...prev, tags: event.target.value }))
                    }
                  />
                </label>
              </div>

              <label className="inline-check">
                <input
                  type="checkbox"
                  checked={postForm.isPublished}
                  onChange={(event) =>
                    setPostForm((prev) => ({
                      ...prev,
                      isPublished: event.target.checked,
                    }))
                  }
                />
                Published
              </label>

              <label>
                Upload Image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(event) =>
                    uploadImageAndSet(event.target.files?.[0], setPostForm, 'image')
                  }
                />
              </label>

              <div className="row-actions">
                <button className="btn-primary" type="submit">
                  {postEditingId ? 'Update Post' : 'Add Post'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setPostForm(initialPostForm);
                    setPostEditingId('');
                  }}
                >
                  Reset
                </button>
              </div>
            </form>

            <div className="admin-list">
              {posts.map((item) => (
                <article key={item._id} className="admin-list-item">
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.excerpt}</p>
                  </div>
                  <div className="row-actions">
                    <button className="btn-secondary" onClick={() => editPost(item)}>
                      Edit
                    </button>
                    <button className="btn-danger" onClick={() => removePost(item._id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === 'registrations' ? (
          <div className="admin-list">
            {registrations.map((item) => (
              <article key={item._id} className="admin-list-item registration-row">
                <div>
                  <h4>{item.childName}</h4>
                  <p>
                    Guardian: {item.guardianName} | Program: {item.preferredProgram}
                  </p>
                  <p>
                    {item.email} | {item.phone}
                  </p>
                </div>

                <div className="row-actions">
                  <select
                    value={item.status}
                    onChange={(event) =>
                      updateRegistration(item._id, event.target.value)
                    }
                  >
                    <option value="new">new</option>
                    <option value="contacted">contacted</option>
                    <option value="enrolled">enrolled</option>
                    <option value="closed">closed</option>
                  </select>
                  <button
                    className="btn-danger"
                    onClick={() => removeRegistration(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}

            {!registrations.length ? <p>No registrations yet.</p> : null}
          </div>
        ) : null}
      </section>
    </main>
  );
}

export default AdminPortal;
