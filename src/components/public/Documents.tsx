import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText, Award, Briefcase, Trophy, Eye, Download, Upload, X, ExternalLink,
  FolderGit2, Github, PlayCircle, BookOpen,
} from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { homepageFirst } from '@/lib/homepage';
import type { DocumentItem, Achievement, Project, Certificate, Experience } from '@/lib/types';

function formatBytes(bytes: number | null | undefined): string {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileKind(url: string): 'pdf' | 'image' {
  return /\.pdf($|\?)/i.test(url) ? 'pdf' : 'image';
}

interface DocumentsProps {
  documents: DocumentItem[];
  certificates: Certificate[];
  experience: Experience[];
  achievements: Achievement[];
  projects: Project[];
}

interface PreviewFile {
  title: string;
  url: string;
  kind: 'pdf' | 'image';
}

export function Documents({ documents, certificates, experience, achievements, projects }: DocumentsProps) {
  const [preview, setPreview] = useState<DocumentItem | null>(null);
  const [filePreview, setFilePreview] = useState<PreviewFile | null>(null);
  const [projectDemo, setProjectDemo] = useState<Project | null>(null);

  const resume = documents.find(d => d.category === 'Resume');
  const internships = experience.filter(e => e.type === 'internship');

  const openFile = (title: string, url: string) =>
    setFilePreview({ title, url, kind: fileKind(url) });

  return (
    <Section
      id="documents"
      title="My Achievements & Documents"
      subtitle="Explore my academic achievements, professional certifications, internship experience and resume."
    >
      {/* Resume highlight */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 border border-blue-500/20 hover:bg-white/10 transition group"
        >
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
              <FileText size={28} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-bold text-theme-primary mb-1">
                {resume?.title ?? 'My Resume'}
              </h3>
              <p className="text-sm text-theme-secondary mb-2">
                {resume?.description || 'Download my latest resume in PDF format.'}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-theme-muted">
                {resume?.file_date && <span>{resume.file_date}</span>}
                {resume?.file_url && formatBytes(resume.file_size) && (
                  <span>· {formatBytes(resume.file_size)}</span>
                )}
                {resume?.file_url && resume.mime_type && <span>· {resume.mime_type}</span>}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              {resume?.file_url ? (
                <>
                  <button
                    onClick={() => setPreview(resume)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium glass hover:bg-white/15 text-theme-primary transition"
                  >
                    <Eye size={15} /> View
                  </button>
                  <a
                    href={resume.file_url}
                    download
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white transition"
                  >
                    <Download size={15} /> Download
                  </a>
                </>
              ) : (
                <span className="text-sm text-theme-muted italic py-2">Resume coming soon</span>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Homepage boxes: each reads its own canonical table */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Certifications box: synced live with the certificates table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0 }}
          className="glass rounded-2xl p-5 hover:bg-white/10 transition group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <Award size={24} className="text-white" />
          </div>
          <h3 className="text-lg font-bold text-theme-primary mb-1">Certifications</h3>
          <p className="text-xs text-theme-muted mb-3">{certificates.length} certificate{certificates.length !== 1 ? 's' : ''}</p>

          <div className="space-y-2">
            {certificates.length === 0 && (
              <p className="text-sm text-theme-muted italic">No certificates added yet.</p>
            )}
            {homepageFirst(certificates).map(cert => (
              <div key={cert.id} className="doc-card rounded-lg p-3">
                <p className="doc-card-title text-sm font-medium truncate">{cert.title}</p>
                {cert.organization && <p className="doc-card-desc text-xs mt-0.5">{cert.organization}{cert.completion_date ? ` · ${cert.completion_date}` : ''}</p>}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {cert.file_url && (
                    <button
                      onClick={() => openFile(cert.title, cert.file_url!)}
                      className="doc-view flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md"
                    >
                      <Eye size={11} /> View
                    </button>
                  )}
                  {cert.file_url && (
                    <a
                      href={cert.file_url}
                      download
                      className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-white/5 hover:bg-white/15 text-theme-secondary transition"
                    >
                      <Download size={11} /> Download
                    </a>
                  )}
                  {!cert.file_url && <span className="text-xs text-theme-muted italic">No file yet</span>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Internship Proofs box: synced live with internship entries in experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-5 hover:bg-white/10 transition group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <Briefcase size={24} className="text-white" />
          </div>
          <h3 className="text-lg font-bold text-theme-primary mb-1">Internship Proofs</h3>
          <p className="text-xs text-theme-muted mb-3">{internships.length} internship{internships.length !== 1 ? 's' : ''}</p>

          <div className="space-y-2">
            {internships.length === 0 && (
              <p className="text-sm text-theme-muted italic">No internships added yet.</p>
            )}
            {homepageFirst(internships).map(exp => (
              <div key={exp.id} className="doc-card rounded-lg p-3">
                <p className="doc-card-title text-sm font-medium truncate">{exp.title}</p>
                {exp.organization && <p className="doc-card-desc text-xs mt-0.5">{exp.organization}{exp.duration ? ` · ${exp.duration}` : ''}</p>}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {exp.certificate_url && (
                    <button
                      onClick={() => openFile(exp.title, exp.certificate_url!)}
                      className="doc-view flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md"
                    >
                      <Eye size={11} /> View
                    </button>
                  )}
                  {exp.certificate_url && (
                    <a
                      href={exp.certificate_url}
                      download
                      className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-white/5 hover:bg-white/15 text-theme-secondary transition"
                    >
                      <Download size={11} /> Download
                    </a>
                  )}
                  {!exp.certificate_url && <span className="text-xs text-theme-muted italic">No proof file</span>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements box: synced live with the achievements table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5 hover:bg-white/10 transition group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <Trophy size={24} className="text-white" />
          </div>
          <h3 className="text-lg font-bold text-theme-primary mb-1">Achievements</h3>
          <p className="text-xs text-theme-muted mb-3">{achievements.length} achievement{achievements.length !== 1 ? 's' : ''}</p>

          <div className="space-y-2">
            {achievements.length === 0 && (
              <p className="text-sm text-theme-muted italic">No achievements added yet.</p>
            )}
            {homepageFirst(achievements).map(a => (
              <div key={a.id} className="doc-card rounded-lg p-3">
                <p className="doc-card-title text-sm font-medium truncate">{a.title}</p>
                {a.event_name && <p className="doc-card-desc text-xs mt-0.5">{a.event_name}{a.event_date ? ` · ${a.event_date}` : ''}</p>}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {a.proof_url && (
                    <button
                      onClick={() => openFile(a.title, a.proof_url!)}
                      className="doc-view flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md"
                    >
                      <Eye size={11} /> View
                    </button>
                  )}
                  {a.proof_url && (
                    <a
                      href={a.proof_url}
                      download
                      className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-white/5 hover:bg-white/15 text-theme-secondary transition"
                    >
                      <Download size={11} /> Download
                    </a>
                  )}
                  {!a.proof_url && <span className="text-xs text-theme-muted italic">No proof file</span>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Projects box: synced live with the Projects section/table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-5 hover:bg-white/10 transition group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mb-4 group-hover:scale-110 transition">
            <FolderGit2 size={24} className="text-white" />
          </div>
          <h3 className="text-lg font-bold text-theme-primary mb-1">Projects</h3>
          <p className="text-xs text-theme-muted mb-3">{projects.length} project{projects.length !== 1 ? 's' : ''}</p>

          <div className="space-y-2">
            {projects.length === 0 && (
              <p className="text-sm text-theme-muted italic">No projects added yet.</p>
            )}
            {homepageFirst(projects).map(proj => (
              <div key={proj.id} className="doc-card rounded-lg p-3">
                <p className="doc-card-title text-sm font-medium truncate">{proj.title}</p>
                {proj.description && (
                  <p className="doc-card-desc text-xs mt-0.5 line-clamp-2">{proj.description}</p>
                )}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {proj.github_url && (
                    <a
                      href={proj.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-white/5 hover:bg-white/15 text-theme-secondary transition"
                    >
                      <Github size={11} /> Code
                    </a>
                  )}
                  {proj.live_url && (
                    <a
                      href={proj.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-blue-600/20 text-blue-300 hover:bg-blue-600/30 transition"
                    >
                      <ExternalLink size={11} /> Live
                    </a>
                  )}
                  {proj.demo_url && (
                    <button
                      onClick={() => setProjectDemo(proj)}
                      className="doc-view flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md"
                    >
                      <PlayCircle size={11} /> Demo
                    </button>
                  )}
                  {proj.docs_url && (
                    <a
                      href={proj.docs_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-white/5 hover:bg-white/15 text-theme-secondary transition"
                    >
                      <BookOpen size={11} /> Docs
                    </a>
                  )}
                  {!proj.github_url && !proj.live_url && !proj.demo_url && !proj.docs_url && (
                    <span className="text-xs text-theme-muted italic">No links yet</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <DocumentPreview doc={preview} onClose={() => setPreview(null)} />
      <FilePreviewModal file={filePreview} onClose={() => setFilePreview(null)} />
      <ProjectDemoModal project={projectDemo} onClose={() => setProjectDemo(null)} />
    </Section>
  );
}

function ProjectDemoModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  if (!project || !project.demo_url) return null;
  const yt = project.demo_url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
  return (
    <Modal open={!!project} onClose={onClose} title={`${project.title} — Demo`} maxWidth="max-w-4xl">
      <div>
        {yt ? (
          <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${yt[1]}`}
              title={`${project.title} demo`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <PlayCircle size={48} className="text-theme-muted mb-3" />
            <p className="text-theme-secondary mb-4">This demo opens in a new tab.</p>
            <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
              <Button><PlayCircle size={16} /> Open Demo</Button>
            </a>
          </div>
        )}
        <div className="flex gap-3 mt-4">
          <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost"><ExternalLink size={16} /> Open in new tab</Button>
          </a>
          <Button variant="ghost" onClick={onClose}><X size={16} /> Close</Button>
        </div>
      </div>
    </Modal>
  );
}

function DocumentPreview({ doc, onClose }: { doc: DocumentItem | null; onClose: () => void }) {
  if (!doc) return null;
  return (
    <Modal open={!!doc} onClose={onClose} title={doc.title} maxWidth="max-w-3xl">
      {doc.file_url ? (
        <div>
          {doc.description && <p className="text-sm text-theme-secondary mb-3">{doc.description}</p>}
          {doc.file_type === 'pdf' ? (
            <iframe src={doc.file_url} className="w-full h-[60vh] rounded-lg" title={doc.title} />
          ) : (
            <img src={doc.file_url} alt={doc.title} className="w-full rounded-lg" />
          )}
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <a href={doc.file_url} download>
              <Button><Download size={16} /> Download</Button>
            </a>
            <a href={doc.file_url} target="_blank" rel="noopener noreferrer">
              <Button variant="ghost"><ExternalLink size={16} /> Open in new tab</Button>
            </a>
            <Button variant="ghost" onClick={onClose}><X size={16} /> Close</Button>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <Upload size={40} className="mx-auto text-theme-muted mb-3" />
          <p className="text-theme-secondary">No file uploaded for this document yet.</p>
          <p className="text-sm text-theme-muted mt-1">The owner can upload it from the admin dashboard.</p>
        </div>
      )}
    </Modal>
  );
}

function FilePreviewModal({ file, onClose }: { file: PreviewFile | null; onClose: () => void }) {
  if (!file) return null;
  return (
    <Modal open={!!file} onClose={onClose} title={file.title} maxWidth="max-w-3xl">
      {file.kind === 'pdf' ? (
        <iframe src={file.url} className="w-full h-[60vh] rounded-lg" title={file.title} />
      ) : (
        <img src={file.url} alt={file.title} className="w-full rounded-lg" />
      )}
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <a href={file.url} download>
          <Button><Download size={16} /> Download</Button>
        </a>
        <a href={file.url} target="_blank" rel="noopener noreferrer">
          <Button variant="ghost"><ExternalLink size={16} /> Open in new tab</Button>
        </a>
        <Button variant="ghost" onClick={onClose}><X size={16} /> Close</Button>
      </div>
    </Modal>
  );
}
