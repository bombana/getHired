import { Clock, ArrowRight } from 'lucide-react';

const ArticleCard = ({ article, onClick }) => {
    return (
        <div
            className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-300 cursor-pointer flex flex-col h-full"
            onClick={() => onClick(article)}
        >
            {/* Image */}
            <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors duration-300" />
                <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                        {article.category}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors line-clamp-2">
                    {article.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                    {article.summary}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                    <div className="flex items-center text-slate-500 text-xs font-medium">
                        <Clock className="w-3.5 h-3.5 mr-1.5" />
                        {article.readTime}
                    </div>
                    <span className="flex items-center text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                        Read Article
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ArticleCard;
