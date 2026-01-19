import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkImportModal = ({ isOpen, onClose, onImport }) => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      setFile(e?.dataTransfer?.files?.[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      setFile(e?.target?.files?.[0]);
    }
  };

  const handleImport = () => {
    if (file) {
      onImport(file);
      setFile(null);
    }
  };

  const downloadTemplate = () => {
    const csvContent = "Name,Jersey Number,Position,Age,Height,Dominant Hand\nJohn Doe,10,Center Back,25,185,Right\nJane Smith,7,Left Wing,23,178,Left";
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'player_import_template.csv';
    a?.click();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1020] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card rounded-lg shadow-elevation-xl w-full max-w-2xl">
        <div className="border-b border-border p-4 md:p-6 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Bulk Import Players</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-muted transition-smooth"
            aria-label="Close modal"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <div className="p-4 md:p-6">
          <div className="mb-4 md:mb-6">
            <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
              <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
              <div className="text-sm text-foreground">
                <p className="font-medium mb-1">Import Instructions:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Download the CSV template below</li>
                  <li>Fill in player details following the format</li>
                  <li>Upload the completed CSV file</li>
                  <li>Jersey numbers must be unique (1-99)</li>
                </ul>
              </div>
            </div>
          </div>

          <button
            onClick={downloadTemplate}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-secondary text-secondary-foreground hover:opacity-90 transition-smooth text-sm md:text-base mb-4 md:mb-6"
          >
            <Icon name="Download" size={18} />
            Download CSV Template
          </button>

          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-8 md:p-12 text-center transition-smooth ${
              dragActive ? 'border-primary bg-primary/10' : 'border-border'
            }`}
          >
            <input
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Icon name="Upload" size={48} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-base md:text-lg font-medium text-foreground mb-2">
                {file ? file?.name : 'Drop CSV file here or click to browse'}
              </p>
              <p className="text-sm text-muted-foreground">
                Supported format: CSV (max 5MB)
              </p>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6 md:mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="default"
              onClick={handleImport}
              disabled={!file}
              iconName="Upload"
              iconPosition="left"
              fullWidth
            >
              Import Players
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkImportModal;