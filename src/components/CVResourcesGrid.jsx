import { FileText, Download } from 'lucide-react';
import Button from './Button';
import { mockCVTemplates } from '../data/mockData';
import { useToast } from '../context/ToastContext';

const CVResourcesGrid = () => {
    const { addToast } = useToast();

    const handleDownload = (templateName) => {
        addToast(`Downloading ${templateName}...`, 'success');
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCVTemplates.map((template) => (
                <div
                    key={template.id}
                    className="group relative bg-white rounded-lg border border-slate-200 hover:border-blue-300 transition-all duration-200 overflow-hidden"
                >
                    {/* Card Header */}
                    <div className="p-6 border-b border-slate-100">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                                <FileText className="w-6 h-6 text-blue-700" />
                            </div>
                            <span className="px-2.5 py-1 rounded text-xs font-medium tracking-wider uppercase bg-slate-100 text-slate-600 border border-slate-200">
                                {template.category}
                            </span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2 leading-tight">
                            {template.name}
                        </h3>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                        <p className="text-sm text-slate-600 leading-relaxed mb-6">
                            {template.description}
                        </p>

                        {/* Download Button */}
                        <a
                            href={template.fileUrl}
                            download
                            className="w-full inline-flex items-center justify-center px-4 py-2.5 bg-blue-700 text-white text-sm font-medium rounded hover:bg-blue-800 transition-colors duration-200"
                            onClick={() => handleDownload(template.name)}
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Download Template
                        </a>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CVResourcesGrid;
