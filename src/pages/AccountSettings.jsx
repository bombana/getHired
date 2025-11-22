import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useAppContext } from '../context/AppContext';
import { User, Mail, Lock, Save, Phone, MapPin, Linkedin, Camera, FileText, AlertTriangle, LogIn, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AccountSettings = () => {
    const { user, updateUser, uploadAvatar, logout } = useAuth();
    const { jobs, trackerEntries } = useAppContext();
    const { addToast } = useToast();
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        bio: user?.bio || '',
        location: user?.location || '',
        linkedIn: user?.linkedIn || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [previewImage, setPreviewImage] = useState(user?.avatar || '');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                addToast('Image size should be less than 2MB', 'error');
                return;
            }
            if (!file.type.startsWith('image/')) {
                addToast('Please upload an image file', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
                uploadAvatar(reader.result);
                addToast('Profile picture updated!', 'success');
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.linkedIn && !formData.linkedIn.includes('linkedin.com')) {
            addToast('Please enter a valid LinkedIn URL', 'error');
            return;
        }
        if (formData.newPassword || formData.confirmPassword) {
            if (formData.newPassword !== formData.confirmPassword) {
                addToast('New passwords do not match', 'error');
                return;
            }
            if (formData.newPassword.length < 6) {
                addToast('Password must be at least 6 characters', 'error');
                return;
            }
        }
        setTimeout(() => {
            updateUser({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                bio: formData.bio,
                location: formData.location,
                linkedIn: formData.linkedIn
            });
            addToast('Profile updated successfully!', 'success');
            setFormData(prev => ({
                ...prev,
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            }));
        }, 500);
    };

    // Calculate account statistics
    // Calculate account statistics
    const accountAge = user?.createdAt
        ? Math.floor((new Date() - new Date(user.createdAt)) / (1000 * 60 * 60 * 24))
        : 0;

    if (user?.isGuest) {
        return (
            <div className="max-w-4xl mx-auto pt-12">
                <div className="bg-white border border-slate-200 p-12 rounded-2xl shadow-sm max-w-lg mx-auto text-center">
                    <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <User className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Guest Mode</h2>
                    <p className="text-slate-500 mb-8">
                        You are currently using GetHired in Guest Mode.
                        Sign in to access full account features, save your progress, and customize your profile.
                    </p>
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center justify-center"
                    >
                        <LogIn className="w-5 h-5 mr-2" />
                        Sign In
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Account Settings</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Account Statistics */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center shadow-sm">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{jobs.length}</div>
                    <div className="text-sm text-slate-500">Jobs Available</div>
                </div>
                <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center shadow-sm">
                    <div className="text-3xl font-bold text-emerald-600 mb-1">{trackerEntries.length}</div>
                    <div className="text-sm text-slate-500">Applications Tracked</div>
                </div>
                <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center shadow-sm">
                    <div className="text-3xl font-bold text-purple-600 mb-1">{accountAge}</div>
                    <div className="text-sm text-slate-500">Days Active</div>
                </div>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                {/* Profile Picture Section */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start mb-8 pb-8 border-b border-slate-100">
                    <div className="relative group mb-4 sm:mb-0">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg overflow-hidden">
                            {previewImage ? (
                                <img src={previewImage} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                user?.name?.charAt(0).toUpperCase()
                            )}
                        </div>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute bottom-0 right-0 p-2 bg-blue-700 hover:bg-blue-800 rounded-full text-white shadow-lg transition-colors"
                        >
                            <Camera className="w-4 h-4" />
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                        />
                    </div>
                    <div className="sm:ml-6 text-center sm:text-left">
                        <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
                        <p className="text-slate-500 mb-2">{user?.email}</p>
                        <p className="text-sm text-slate-400">
                            Click the camera icon to upload a new profile picture (max 2MB)
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-2">Personal Information</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+1 (555) 123-4567"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="New York, NY"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">LinkedIn Profile</label>
                            <div className="relative">
                                <Linkedin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                                <input
                                    type="url"
                                    name="linkedIn"
                                    value={formData.linkedIn}
                                    onChange={handleChange}
                                    placeholder="https://linkedin.com/in/yourprofile"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Bio</label>
                            <div className="relative">
                                <FileText className="absolute left-4 top-4 text-slate-400 h-5 w-5" />
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Tell us about yourself..."
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Password Change */}
                    <div className="space-y-4 pt-4">
                        <h3 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-2">Change Password</h3>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Current Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                                <input
                                    type="password"
                                    name="currentPassword"
                                    value={formData.currentPassword}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">New Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                                    <input
                                        type="password"
                                        name="newPassword"
                                        value={formData.newPassword}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Confirm Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 flex justify-end">
                        <button
                            type="submit"
                            className="btn-primary flex items-center px-8 py-3"
                        >
                            <Save className="w-5 h-5 mr-2" />
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AccountSettings;
