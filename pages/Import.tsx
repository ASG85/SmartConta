import React, { useState } from 'react';
import { UploadCloud, FileText, AlertCircle, Check } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Import: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setSuccess(false);
    }
  };

  const handleUpload = () => {
    setUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      setFile(null);
    }, 2000);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-zinc-900">Importação de Extrato</h1>
        <p className="text-zinc-500">Faça upload de arquivos OFX ou CSV para conciliação automática.</p>
      </div>

      <div 
        className={`
          relative border-2 border-dashed rounded-xl p-12 text-center transition-all
          ${dragActive ? 'border-zinc-900 bg-zinc-50' : 'border-zinc-300 bg-white'}
          ${success ? 'border-green-500 bg-green-50' : ''}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {success ? (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
              <Check size={32} />
            </div>
            <h3 className="text-lg font-bold text-zinc-900">Importação Concluída!</h3>
            <p className="text-zinc-500 mt-2">Foram processadas 45 novas transações.</p>
            <Button className="mt-6" onClick={() => setSuccess(false)}>Importar Outro</Button>
          </div>
        ) : (
          <>
            <div className="w-16 h-16 bg-zinc-100 text-zinc-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <UploadCloud size={32} />
            </div>
            
            {file ? (
              <div className="mb-6">
                <p className="font-medium text-zinc-900">{file.name}</p>
                <p className="text-sm text-zinc-500">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
            ) : (
              <div className="mb-6">
                <p className="font-medium text-zinc-900">Arraste e solte seu arquivo aqui</p>
                <p className="text-sm text-zinc-500 mt-1">Suporta .OFX e .CSV (Nubank, Inter, Itaú)</p>
              </div>
            )}

            <input 
              type="file" 
              id="file-upload" 
              className="hidden" 
              accept=".ofx,.csv"
              onChange={(e) => {
                if (e.target.files?.[0]) setFile(e.target.files[0]);
              }}
            />
            
            {!file && (
              <label htmlFor="file-upload" className="cursor-pointer">
                {/* Fixed: Use as="span" to render as a span but styled as a button, avoiding nested button in label */}
                <Button variant="outline" as="span">Selecionar Arquivo</Button>
              </label>
            )}

            {file && (
              <div className="flex gap-2 justify-center">
                <Button variant="ghost" onClick={() => setFile(null)}>Cancelar</Button>
                <Button onClick={handleUpload} disabled={uploading}>
                  {uploading ? 'Processando...' : 'Confirmar Importação'}
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3">
        <AlertCircle className="text-blue-600 flex-shrink-0" size={20} />
        <div className="text-sm text-blue-800">
          <p className="font-bold mb-1">Dica de Importação</p>
          <p>Para melhores resultados, certifique-se que seu CSV segue o padrão: Data, Descrição, Valor, Categoria.</p>
        </div>
      </div>
    </div>
  );
};