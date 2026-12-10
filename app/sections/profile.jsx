'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import {
    Phone,
    Mail,
    Globe,
    MessageCircle,
    Linkedin,
    Twitter,
    Instagram,
    Github,
    UserPlus,
    Star,
    MapPin,
    Building2,
    ChevronRight,
    Send,
    Share2,
    Download,
    ExternalLink,
    CheckCircle2,
    Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateVCard } from '@/lib/utils';
import { usePublicProfile } from '@/lib/api';
import brandLogo from '@/assets/logo.png';

const getWhatsAppHref = (phone, name) => {
    const phoneDigits = String(phone || '').replace(/\D/g, '');
    if (!phoneDigits) return null;
    const firstName = String(name || '').trim().split(' ')[0] || 'there';
    const text = encodeURIComponent(`Hi ${firstName}, I found your profile.`);
    return `https://wa.me/${phoneDigits}?text=${text}`;
};

export default function Profile() {
    const params = useParams();
    const profileId = params.id;
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const { profile, isLoading, error } = usePublicProfile(profileId);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mx-auto mb-4" />
                    <p className="text-white/60 text-lg">Loading profile...</p>
                </div>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center px-6">
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
                        <ExternalLink className="w-10 h-10 text-red-400" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-3">Profile Not Found</h1>
                    <p className="text-white/60 mb-8">The profile you&apos;re looking for doesn&apos;t exist.</p>
                    <a
                        href="/"
                        className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-2xl font-bold hover:bg-white/90 transition-all"
                    >
                        ← Go back to home
                    </a>
                </div>
            </div>
        );
    }

    const {
        name,
        executive_title,
        organization,
        address,
        professional_narrative,
        phone_number,
        email,
        featured_image,
        slug,
        ecosystem_nodes
    } = profile;
    const whatsappHref = getWhatsAppHref(phone_number, name);

    const handleSaveContact = () => {
        setIsSaving(true);
        generateVCard(profile);
        setTimeout(() => setIsSaving(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-indigo-500/30">
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="relative max-w-xl mx-auto px-6 pt-12 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-[40px] p-8 mb-8 overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-6">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                            <Share2 className="w-4 h-4 text-white/60" />
                        </div>
                    </div>

                    <div className="flex flex-col items-center text-center">
                        <div className="relative mb-6">
                            <div className="w-32 h-32 rounded-[32px] overflow-hidden border-2 border-white/20 shadow-2xl">
                                <img
                                    src={featured_image || '/placeholder.svg'}
                                    alt={name || 'Profile'}
                                    title={name || 'Profile'}
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center border-4 border-[#0A0A0B]">
                                <CheckCircle2 className="w-4 h-4 text-white" />
                            </div>
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight mb-1">{name || 'Loading...'}</h1>
                        <p className="text-indigo-400 font-medium text-sm tracking-wide uppercase mb-4">
                            {executive_title || 'Professional'}
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 text-white/40 text-xs font-medium mb-6">
                            {organization && (
                                <div className="flex items-center gap-1.5">
                                    <Building2 className="w-3.5 h-3.5" />
                                    <span>{organization}</span>
                                </div>
                            )}
                            {address && (
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5" />
                                    <span>{address}</span>
                                </div>
                            )}
                        </div>

                        {professional_narrative && (
                            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                                {professional_narrative}
                            </p>
                        )}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 gap-4 mb-12">
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSaveContact}
                        className="group relative overflow-hidden bg-white text-black py-5 rounded-3xl font-bold flex items-center justify-center gap-3 transition-all"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-violet-500 opacity-0 group-hover:opacity-10 transition-opacity" />
                        {isSaving ? (
                            <>
                                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                                <span>Contact Ready</span>
                            </>
                        ) : (
                            <>
                                <UserPlus className="w-5 h-5" />
                                <span>Add to Contacts</span>
                            </>
                        )}
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                            navigator.clipboard.writeText(window.location.href);
                            alert('Profile link copied!');
                        }}
                        className="bg-white/5 border border-white/10 text-white py-4 rounded-3xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
                    >
                        <Share2 className="w-4 h-4 text-indigo-400" /> Share
                    </motion.button>
                    {whatsappHref && (
                        <motion.a
                            whileTap={{ scale: 0.98 }}
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-600 text-white py-4 rounded-3xl font-bold flex items-center justify-center gap-2 hover:bg-green-500 transition-all"
                        >
                            <MessageCircle className="w-5 h-5" /> WhatsApp Instant Message
                        </motion.a>
                    )}
                </div>

                {(phone_number || email || whatsappHref) && (
                    <div className="space-y-4 mb-12">
                        <h3 className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-4 mb-4">Direct Channels</h3>
                        <div className="grid grid-cols-1 gap-3">
                            {phone_number && (
                                <motion.a
                                    href={`tel:${phone_number}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ x: 4 }}
                                    className="flex items-center gap-4 p-5 bg-white/[0.03] border border-white/[0.06] rounded-[24px] hover:bg-white/[0.06] transition-all group"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-wider">Mobile</p>
                                        <p className="text-sm font-semibold text-white/90">{phone_number}</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-white/40 transition-colors" />
                                </motion.a>
                            )}

                            {email && (
                                <motion.a
                                    href={`mailto:${email}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ x: 4 }}
                                    className="flex items-center gap-4 p-5 bg-white/[0.03] border border-white/[0.06] rounded-[24px] hover:bg-white/[0.06] transition-all group"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-rose-400">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-wider">Email</p>
                                        <p className="text-sm font-semibold text-white/90">{email}</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-white/40 transition-colors" />
                                </motion.a>
                            )}

                            {whatsappHref && (
                                <motion.a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ x: 4 }}
                                    className="flex items-center gap-4 p-5 bg-white/[0.03] border border-white/[0.06] rounded-[24px] hover:bg-white/[0.06] transition-all group"
                                >
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-emerald-400">
                                        <MessageCircle className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-[10px] font-bold text-white/30 uppercase tracking-wider">WhatsApp</p>
                                        <p className="text-sm font-semibold text-white/90">Instant Message</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-white/10 group-hover:text-white/40 transition-colors" />
                                </motion.a>
                            )}
                        </div>
                    </div>
                )}

                {ecosystem_nodes && ecosystem_nodes.length > 0 && (
                    <div className="mb-12">
                        <h3 className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] text-center mb-6">Social Ecosystem</h3>
                        <div className="flex justify-center gap-4 flex-wrap">
                            {ecosystem_nodes.filter(node => node.is_active).map((node) => {
                                const getIcon = (platformName) => {
                                    const name = platformName?.toLowerCase() || '';
                                    if (name.includes('linkedin')) return <Linkedin className="w-5 h-5" />;
                                    if (name.includes('twitter') || name.includes('x.com')) return <Twitter className="w-5 h-5" />;
                                    if (name.includes('instagram')) return <Instagram className="w-5 h-5" />;
                                    if (name.includes('github')) return <Github className="w-5 h-5" />;
                                    if (name.includes('whatsapp')) return <MessageCircle className="w-5 h-5" />;
                                    return <Globe className="w-5 h-5" />;
                                };

                                return (
                                    <motion.a
                                        key={node.id}
                                        href={node.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ y: -4, scale: 1.1 }}
                                        className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white hover:border-white/20 transition-all shadow-xl"
                                        title={`${node.social_media?.name || 'Social Link'}: ${node.url}`}
                                    >
                                        {getIcon(node.social_media?.name)}
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>
                )}

                <div className="text-center pt-8 opacity-20 hover:opacity-100 transition-opacity duration-500">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Powered by</p>
                    <div className="flex items-center justify-center">
                        <Image
                            src={brandLogo}
                            alt="GrowSnap"
                            width={200}
                            height={60}
                            className="h-12 w-auto object-contain"
                        />
                    </div>
                </div>
            </div>

            <div className="fixed bottom-8 left-0 right-0 px-6 z-40 sm:hidden">
                <motion.button
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSaveContact}
                    className="w-full bg-white text-black py-5 rounded-[24px] font-bold shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center gap-3 transition-all"
                >
                    {isSaving ? (
                        <>
                            <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                            <span>Contact Ready</span>
                        </>
                    ) : (
                        <>
                            <UserPlus className="w-5 h-5" />
                            <span>Save to Contacts</span>
                        </>
                    )}
                </motion.button>
            </div>

            <AnimatePresence>
                {showReviewForm && (
                    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowReviewForm(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            className="bg-[#121214] w-full max-w-md rounded-t-[40px] sm:rounded-[40px] p-10 relative z-10 border border-white/10"
                        >
                            <h3 className="text-2xl font-bold mb-2">Endorse {name?.split(' ')[0]}</h3>
                            <p className="text-sm text-white/40 mb-8">Share your professional experience.</p>

                            <div className="space-y-6">
                                <div className="flex justify-center gap-3">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button key={star} className="p-1 transition-transform hover:scale-110">
                                            <Star className="w-10 h-10 text-white/5 hover:text-amber-400 transition-colors" />
                                        </button>
                                    ))}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Your Name</label>
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Comment</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Write your endorsement..."
                                        className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                    />
                                </div>
                                <button
                                    onClick={() => setShowReviewForm(false)}
                                    className="w-full bg-white text-black py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-all"
                                >
                                    <Send className="w-4 h-4" /> Submit Endorsement
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}