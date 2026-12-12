import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Eye, Download, ExternalLink, FileText, Image as ImageIcon, Calendar } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import type { Achievement } from '@/lib/types';

interface AchievementsProps {
  achievements: Achievement[];
}

function formatBytes(bytes: number | null | undefined): string {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isImage(url: string): boolean {
  return /\.(jpg|jpeg|png|gif|webp)$/i.test(url.split('?')[0]);
}

export function Achievements({ achievements }: AchievementsProps) {
  const [preview, setPreview] = useState<Achievement | null>(null);

  const previewIsImage = preview?.proof_url ? isImage(preview.proof_url) : false;

  return (
    <Section
      id="achievements"
      title="Achievements"
      subtitle="Hackathon wins, coding milestones, and open-source contributions I'm proud of."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((a, idx) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="glass rounded-2xl p-5 hover:bg-white/10 transition group flex flex-col"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <Trophy size={22} className="text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-theme-primary leading-snug">{a.title}</h3>
                {a.event_name && (
                  <p className="text-xs text-accent font-medium mt-0.5">{a.event_name}</p>
                )}
              </div>
            </div>
            {a.description && (
              <p className="text-theme-secondary text-sm leading-relaxed mb-3 flex-1">{a.description}</p>
            )}
            {a.event_date && (
              <p className="text-xs text-theme-muted flex items-center gap-1.5 mb-3">
                <Calendar size={12} /> {a.event_date}
              </p>
            )}
            <div className="flex flex-wrap gap-2 mt-auto">
              {a.proof_url && (
                <button
                  onClick={() => setPreview(a)}
                  className="doc-view flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md"
                >
                  <Eye size={12} /> View Proof
                </button>
              )}
              {a.proof_url && (
                <a
                  href={a.proof_url}
                  download
                  className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/15 text-theme-secondary transition"
                >
                  <Download size={12} /> Download
                </a>
              )}
              {a.verification_url && (
                <a
                  href={a.verification_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-blue-600/20 text-blue-300 hover:bg-blue-600/30 transition"
                >
                  <ExternalLink size={12} /> Verify
                </a>
              )}
              {!a.proof_url && !a.verification_url && (
                <span className="text-xs text-theme-muted italic">Details only</span>
              )}
            </div>
          </motion.div>
        ))}
        {achievements.length === 0 && (
          <p className="text-theme-muted col-span-full text-center py-8">No achievements to show yet.</p>
        )}
      </div>

      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview?.title ?? ''} maxWidth="max-w-3xl">
        {preview && preview.proof_url && (
          <div>
            {preview.event_name && (
              <p className="text-sm text-accent font-medium mb-1">{preview.event_name}</p>
            )}
            {preview.description && <p className="text-sm text-theme-secondary mb-3">{preview.description}</p>}
            {previewIsImage ? (
              <img src={preview.proof_url} alt={preview.title} className="w-full rounded-lg" />
            ) : (
              <iframe src={preview.proof_url} className="w-full h-[60vh] rounded-lg" title={preview.title} />
            )}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <a href={preview.proof_url} download>
                <Button><Download size={16} /> Download</Button>
              </a>
              <a href={preview.proof_url} target="_blank" rel="noopener noreferrer">
                <Button variant="ghost"><ExternalLink size={16} /> Open in new tab</Button>
              </a>
              <Button variant="ghost" onClick={() => setPreview(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
}
