import { X, Clock, Calendar, Share2, Bookmark } from 'lucide-react';
import { useEffect } from 'react';

const ArticleModal = ({ article, onClose }) => {
    // Prevent background scrolling when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    if (!article) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Header Image */}
                <div className="relative h-64 sm:h-80 flex-shrink-0">
                    <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                        <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4 shadow-sm">
                            {article.category}
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4 text-shadow-sm">
                            {article.title}
                        </h2>
                        <div className="flex items-center space-x-6 text-sm font-medium text-slate-200">
                            <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-2" />
                                {article.readTime}
                            </div>
                            <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2" />
                                Updated Today
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 sm:p-10 bg-white">
                    <div
                        className="prose prose-slate prose-lg max-w-none
                        prose-headings:font-bold prose-headings:text-slate-900 
                        prose-p:text-slate-600 prose-p:leading-relaxed
                        prose-li:text-slate-600
                        prose-strong:text-slate-900 prose-strong:font-semibold
                        prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />
                </div>

                {/* Footer Actions */}
                <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center flex-shrink-0">
                    <div className="flex space-x-2">
                        <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Save for later">
                            <Bookmark className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Share">
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors"
                    >
                        Close Article
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ArticleModal;
