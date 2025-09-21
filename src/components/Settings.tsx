'use client';

import { Config } from '@/types/config';
import { useEffect, useRef } from 'react';

interface SettingsProps {
    isOpen: boolean;
    onClose: () => void;
    config: Config;
    onConfigChange: (newConfig: Config) => void;
}

const Settings: React.FC<SettingsProps> = ({ isOpen, onClose, config, onConfigChange }) => {
    const settingsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleTemplateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onConfigChange({
            ...config,
            template: {
                ...config.template,
                [e.target.name]: e.target.value,
            },
        });
    };

    const handleDownloadChange = (key: keyof Config['download'], value: string | boolean | number) => {
        onConfigChange({
            ...config,
            download: {
                ...config.download,
                [key]: value,
            },
        });
    };

    const inputClasses = "w-full bg-slate-700 text-white rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition";
    const radioBaseClasses = "text-white px-3 py-1 rounded-md hover:bg-blue-500 transition text-sm";
    const radioActiveClasses = "bg-blue-600";
    const radioInactiveClasses = "bg-slate-600";
    
    const RadioButton = ({ name, value, current, onClick, children }: { name: string, value: any, current: any, onClick: (name: string, value: any) => void, children: React.ReactNode }) => (
        <button onClick={() => onClick(name, value)} className={`${radioBaseClasses} ${current === value ? radioActiveClasses : radioInactiveClasses}`}>
            {children}
        </button>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-slate-800 rounded-lg shadow-lg p-6 w-full max-w-2xl text-slate-200" ref={settingsRef}>
                <h2 className="text-2xl font-bold mb-6 text-center text-white">Settings</h2>
                
                <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3 border-b border-slate-600 pb-2">File Name Format</h3>
                    <div className="space-y-3">
                        <div className="flex items-center">
                            <label className="w-32 shrink-0">Track:</label>
                            <input type="text" name="track" value={config.template.track} onChange={handleTemplateChange} className={inputClasses} />
                        </div>    
                        <div className="flex items-center">
                            <label className="w-32 shrink-0">Video:</label>
                            <input type="text" name="video" value={config.template.video} onChange={handleTemplateChange} className={inputClasses} />
                        </div>
                        <div className="flex items-center">
                            <label className="w-32 shrink-0">Album:</label>
                            <input type="text" name="album" value={config.template.album} onChange={handleTemplateChange} className={inputClasses} />
                        </div>
                        <div className="flex items-center">
                            <label className="w-32 shrink-0">Playlist:</label>
                            <input type="text" name="playlist" value={config.template.playlist} onChange={handleTemplateChange} className={inputClasses} />
                        </div>
                    </div>
               </div>

                <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3 border-b border-slate-600 pb-2">Download Options</h3>
                    <div className="space-y-3">
                        <div className="flex items-center">
                            <label className="w-32 shrink-0">Quality:</label>
                            <div className="flex space-x-2">
                                <RadioButton name="quality" value="LOW" current={config.download.quality} onClick={handleDownloadChange}>Low</RadioButton>
                                <RadioButton name="quality" value="HIGH" current={config.download.quality} onClick={handleDownloadChange}>Medium</RadioButton>
                                <RadioButton name="quality" value="LOSSLESS" current={config.download.quality} onClick={handleDownloadChange}>High</RadioButton>
                                <RadioButton name="quality" value="HI_RES_LOSSLESS" current={config.download.quality} onClick={handleDownloadChange}>Master</RadioButton>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label className="w-32 shrink-0">Include Singles:</label>
                            <div className="flex space-x-2">
                                <RadioButton name="singles_filter" value="none" current={config.download.singles_filter} onClick={handleDownloadChange}>None</RadioButton>
                                <RadioButton name="singles_filter" value="only" current={config.download.singles_filter} onClick={handleDownloadChange}>Only</RadioButton>
                                <RadioButton name="singles_filter" value="include" current={config.download.singles_filter} onClick={handleDownloadChange}>Include</RadioButton>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label className="w-32 shrink-0">Download Videos:</label>
                            <div className="flex space-x-2">
                                <RadioButton name="download_video" value={true} current={config.download.download_video} onClick={handleDownloadChange}>True</RadioButton>
                                <RadioButton name="download_video" value={false} current={config.download.download_video} onClick={handleDownloadChange}>False</RadioButton>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <label className="w-32 shrink-0">Threads:</label>
                            <input type="number" name="threads" value={config.download.threads} onChange={(e) => handleDownloadChange('threads', parseInt(e.target.value, 10))} className={inputClasses} />
                        </div>
                    </div>
                </div>

                <div className="flex justify-center mt-8">
                    <button className="px-8 py-2 rounded-md font-semibold text-white transition-all duration-200 ease-in-out bg-blue-500 hover:bg-blue-600" onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
