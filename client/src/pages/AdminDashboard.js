import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cactus, 
  MessageSquare, 
  Briefcase, 
  LayoutDashboard, 
  LogOut,
  Plus,
  Trash2,
  Edit,
  X,
  Loader2,
  Mail,
  Phone,
  Calendar,
  ExternalLink
} from 'lucide-react';
import axios from 'axios';

const AdminDashboard = ({ showToast }) => {
  const [activeTab, setActiveTab] = useState('messages');
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    image: '',
    category: 'Website',
    technologies: '',
    liveUrl: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin');
      return;
    }
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const config = { headers: { 'x-auth-token': token } };

      const [messagesRes, projectsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/contact', config),
        axios.get('http://localhost:5000/api/portfolio', config)
      ]);

      if (messagesRes.data.success) setMessages(messagesRes.data.data);
      if (projectsRes.data.success) setProjects(projectsRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    showToast('Logged out successfully', 'success');
    navigate('/');
  };

  const deleteMessage = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      await axios.delete(`http://localhost:5000/api/contact/${id}`, {
        headers: { 'x-auth-token': token }
      });
      setMessages(messages.filter(m => m._id !== id));
      showToast('Message deleted', 'success');
    } catch (error) {
      showToast('Failed to delete message', 'error');
    }
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const token = localStorage.getItem('adminToken');
      const projectData = {
        ...projectForm,
        technologies: projectForm.technologies.split(',').map(t => t.trim())
      };

      if (editingProject) {
        await axios.put(`http://localhost:5000/api/portfolio/${editingProject._id}`, projectData, {
          headers: { 'x-auth-token': token }
        });
        showToast('Project updated successfully', 'success');
      } else {
        await axios.post('http://localhost:5000/api/portfolio', projectData, {
          headers: { 'x-auth-token': token }
        });
        showToast('Project created successfully', 'success');
      }

      setShowProjectModal(false);
      setEditingProject(null);
      setProjectForm({ title: '', description: '', image: '', category: 'Website', technologies: '', liveUrl: '' });
      fetchData();
    } catch (error) {
      showToast('Failed to save project', 'error');
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      await axios.delete(`http://localhost:5000/api/portfolio/${id}`, {
        headers: { 'x-auth-token': token }
      });
      setProjects(projects.filter(p => p._id !== id));
      showToast('Project deleted', 'success');
    } catch (error) {
      showToast('Failed to delete project', 'error');
    }
  };

  const editProject = (project) => {
    setEditingProject(project);
    setProjectForm({
      title: project.title,
      description: project.description,
      image: project.image,
      category: project.category,
      technologies: project.technologies.join(', '),
      liveUrl: project.liveUrl || ''
    });
    setShowProjectModal(true);
  };

  const tabs = [
    { id: 'messages', label: 'Messages', icon: MessageSquare, count: messages.length },
    { id: 'projects', label: 'Projects', icon: Briefcase, count: projects.length },
  ];

  const stats = [
    { label: 'Total Messages', value: messages.length, icon: MessageSquare, color: 'from-blue-500 to-blue-600' },
    { label: 'Total Projects', value: projects.length, icon: Briefcase, color: 'from-green-500 to-green-600' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cactus-green animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-gray-400">Manage your messages and portfolio projects</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 mb-1">{stat.label}</p>
                  <p className="text-4xl font-bold gradient-text">{stat.value}</p>
                </div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-cactus-green text-cactus-dark'
                  : 'bg-glass border border-glass-border text-gray-300 hover:border-cactus-green/50'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === tab.id ? 'bg-cactus-dark/20' : 'bg-cactus-green/20 text-cactus-green'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'messages' && (
            <motion.div
              key="messages"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card p-6"
            >
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No messages yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message._id}
                      className="p-6 rounded-xl bg-glass border border-glass-border"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{message.name}</h3>
                            <span className="px-3 py-1 rounded-full text-xs bg-cactus-green/20 text-cactus-green">
                              {message.service}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
                            <span className="flex items-center gap-1">
                              <Mail className="w-4 h-4" /> {message.email}
                            </span>
                            {message.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="w-4 h-4" /> {message.phone}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" /> 
                              {new Date(message.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-gray-300">{message.message}</p>
                        </div>
                        <button
                          onClick={() => deleteMessage(message._id)}
                          className="p-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex justify-end mb-6">
                <button
                  onClick={() => {
                    setEditingProject(null);
                    setProjectForm({ title: '', description: '', image: '', category: 'Website', technologies: '', liveUrl: '' });
                    setShowProjectModal(true);
                  }}
                  className="glow-button flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Project
                </button>
              </div>

              {projects.length === 0 ? (
                <div className="glass-card p-12 text-center">
                  <Briefcase className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 mb-4">No projects yet</p>
                  <button
                    onClick={() => setShowProjectModal(true)}
                    className="outline-button"
                  >
                    Add Your First Project
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((project) => (
                    <div
                      key={project._id}
                      className="glass-card overflow-hidden group"
                    >
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        />
                      </div>
                      <div className="p-6">
                        <span className="inline-block px-3 py-1 rounded-full text-xs bg-cactus-green/20 text-cactus-green mb-2">
                          {project.category}
                        </span>
                        <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                        <p className="text-gray-400 text-sm line-clamp-2 mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.technologies?.map((tech, idx) => (
                            <span key={idx} className="px-2 py-1 rounded-lg text-xs bg-glass border border-glass-border">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => editProject(project)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cactus-green/10 text-cactus-green hover:bg-cactus-green/20 transition-colors"
                          >
                            <Edit className="w-4 h-4" /> Edit
                          </button>
                          <button
                            onClick={() => deleteProject(project._id)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {showProjectModal && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowProjectModal(false)}
          >
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">
                  {editingProject ? 'Edit Project' : 'Add New Project'}
                </h2>
                <button
                  onClick={() => setShowProjectModal(false)}
                  className="p-2 rounded-lg bg-glass border border-glass-border hover:border-cactus-green/50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleProjectSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                  <input
                    type="text"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    required
                    className="form-input"
                    placeholder="Project Title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                  <textarea
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    required
                    rows="3"
                    className="form-input resize-none"
                    placeholder="Project Description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Image URL</label>
                  <input
                    type="url"
                    value={projectForm.image}
                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                    required
                    className="form-input"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                    <select
                      value={projectForm.category}
                      onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                      className="form-input"
                    >
                      <option value="Website">Website</option>
                      <option value="MERN">MERN</option>
                      <option value="E-Commerce">E-Commerce</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Live URL</label>
                    <input
                      type="url"
                      value={projectForm.liveUrl}
                      onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                      className="form-input"
                      placeholder="https://example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Technologies (comma separated)</label>
                  <input
                    type="text"
                    value={projectForm.technologies}
                    onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                    required
                    className="form-input"
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  className="glow-button w-full flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>{editingProject ? 'Update Project' : 'Create Project'}</span>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;

