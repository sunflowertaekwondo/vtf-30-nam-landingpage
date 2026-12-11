// Nội dung từ Kỷ yếu 30 năm: thẻ thư chúc mừng, mục tư liệu và khung đọc toàn văn.
import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, FileText, X } from 'lucide-react';
import { KY_YEU_LETTERS, KyYeuLetterId } from '../data/kyYeuLetters';
import { KY_YEU_DIA_PHUONG, KY_YEU_LABELS, KY_YEU_NOI_BAT, KyYeuDoc, KyYeuPhoto } from '../data/kyYeuIndex';

export type KyYeuTarget = { kind: 'letter'; id: KyYeuLetterId } | { kind: 'doc'; id: string; highlight?: string };

type Open = (target: KyYeuTarget) => void;

export const KyYeuLetterCard: React.FC<{ id: KyYeuLetterId; onOpen: Open }> = ({ id, onOpen }) => {
  const letter = KY_YEU_LETTERS[id];
  return (
    <article className="honor-letter-card">
      <div className="letter-seal-header">
        <img src={letter.portrait} alt={letter.author} className="president-avatar-thumb" width={64} height={64} />
        <div className="letter-head-text">
          <span className="letter-org">{letter.org.toLocaleUpperCase('vi-VN')}</span>
          <h3 className="letter-author">{letter.author}</h3>
          <span className="letter-meta">Thư chúc mừng in trong Kỷ yếu 30 năm VTF</span>
        </div>
        <img src={letter.logo} alt="" className="letter-corner-logo" />
      </div>

      <blockquote className="letter-quote-body">
        “{letter.paragraphs[0]}
        <br />
        <br />
        {letter.paragraphs[1]}”
      </blockquote>

      <div className="letter-card-actions">
        <button type="button" className="btn-read-full-speech" onClick={() => onOpen({ kind: 'letter', id })}>
          <FileText size={16} />
          <span>Xem Toàn Văn Thư Chúc Mừng</span>
        </button>
      </div>
    </article>
  );
};

export const KyYeuSection: React.FC<{ onOpen: Open }> = ({ onOpen }) => (
  <section id="ky-yeu" className="section-block">
    <div className="container">
      <div className="section-header-center">
        <span className="section-eyebrow">KỶ YẾU 30 NĂM · 1996 – 2026</span>
        <h2 className="section-h2">Tư Liệu Từ Kỷ Yếu: Chặng Đường 30 Năm & {KY_YEU_DIA_PHUONG.length} Tỉnh, Đơn Vị</h2>
        <p className="section-subtitle">
          Bài viết của Chủ tịch Liên đoàn, album khoảnh khắc lịch sử và bài giới thiệu của các tỉnh, thành, đơn vị in
          trong Kỷ yếu 30 năm Liên đoàn Taekwondo Việt Nam. Bấm vào từng mục để đọc toàn văn và xem ảnh.
        </p>
      </div>

      <div className="ky-yeu-features">
        {KY_YEU_NOI_BAT.map((card) => (
          <button key={card.id} type="button" className="ky-yeu-feature" onClick={() => onOpen({ kind: 'doc', id: card.id })}>
            <img src={card.cover} alt="" loading="lazy" />
            <span className="ky-yeu-card-text">
              <span className="ky-yeu-kicker">{KY_YEU_LABELS[card.id]}</span>
              <strong>{card.name}</strong>
              <span>{card.subtitle || `${card.photos} ảnh tư liệu có chú thích`}</span>
            </span>
          </button>
        ))}
      </div>

      <h3 className="ky-yeu-subhead">Taekwondo các tỉnh, thành, đơn vị</h3>
      <div className="ky-yeu-grid">
        {KY_YEU_DIA_PHUONG.map((card) => (
          <button key={card.id} type="button" className="ky-yeu-card" onClick={() => onOpen({ kind: 'doc', id: card.id })}>
            <img src={card.cover} alt="" loading="lazy" />
            <span className="ky-yeu-card-text">
              <strong>{card.name}</strong>
              <span>
                <BookOpen size={13} /> Bài giới thiệu · {card.photos} ảnh
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  </section>
);

// Tô đậm tên người đang tra cứu trong bài.
const Marked: React.FC<{ text: string; name?: string }> = ({ text, name }) => {
  if (!name) return <>{text}</>;
  const parts = text.split(new RegExp(`(${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?!\\p{L})`, 'giu'));
  return <>{parts.map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}</>;
};

const Figure: React.FC<{ photo: KyYeuPhoto; name?: string }> = ({ photo, name }) => (
  <figure className="ky-yeu-photo">
    <img src={photo.src} alt={photo.caption || 'Ảnh tư liệu trong Kỷ yếu 30 năm'} width={photo.width} height={photo.height} loading="lazy" />
    {photo.caption && (
      <figcaption>
        <Marked text={photo.caption} name={name} />
      </figcaption>
    )}
  </figure>
);

const Article: React.FC<{ doc: KyYeuDoc; highlight?: string }> = ({ doc, highlight }) => (
  <>
    <div className="speech-title-block">
      <h3 id="ky-yeu-reader-title">{doc.title}</h3>
      {doc.subtitle && <p className="speech-sub-heading">{doc.subtitle}</p>}
      {doc.author && <p className="speech-sub-heading">{doc.author}</p>}
    </div>

    {doc.blocks.length > 0 && (
      <div className="speech-verbatim-content ky-yeu-body">
        {doc.lead && (
          <p>
            <strong>{doc.lead}</strong>
          </p>
        )}
        {doc.photos[0] && <Figure photo={doc.photos[0]} name={highlight} />}
        {doc.blocks.map((block, i) =>
          block.h ? (
            <h4 key={i}>{block.t}</h4>
          ) : (
            <p key={i}>
              <Marked text={block.t} name={highlight} />
            </p>
          )
        )}
      </div>
    )}

    <div className="ky-yeu-photos">
      {doc.photos.slice(doc.blocks.length > 0 ? 1 : 0).map((photo) => (
        <Figure key={photo.src} photo={photo} name={highlight} />
      ))}
    </div>

    <p className="ky-yeu-source">Nguồn: Kỷ yếu 30 năm Liên đoàn Taekwondo Việt Nam (1996 – 2026).</p>
  </>
);

const Letter: React.FC<{ id: KyYeuLetterId }> = ({ id }) => {
  const letter = KY_YEU_LETTERS[id];
  return (
    <>
      <div className="speech-title-block">
        <img src={letter.logo} alt="" className="speech-center-logo" />
        <img src={letter.portrait} alt={letter.author} className="speech-portrait ky-yeu-portrait" width={160} height={160} />
        <h3 id="ky-yeu-reader-title">{letter.title.toLocaleUpperCase('vi-VN')}</h3>
        <p className="speech-sub-heading">{letter.subtitle}</p>
      </div>
      <div className="speech-verbatim-content">
        {letter.greeting && <p>{letter.greeting}</p>}
        {letter.paragraphs.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p>{letter.closing}</p>
      </div>
      <div className="speech-signature-block">
        <div className="sig-col">
          <span className="sig-role">{letter.signature[0]}</span>
          <strong className="sig-name">{letter.signature[1]}</strong>
        </div>
      </div>
    </>
  );
};

export const KyYeuReader: React.FC<{ target: KyYeuTarget; onClose: () => void }> = ({ target, onClose }) => {
  // Toàn văn các bài chỉ tải khi mở bài đầu tiên.
  const [docs, setDocs] = useState<KyYeuDoc[] | null>(null);
  const [failed, setFailed] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (target.kind !== 'doc' || docs) return;
    import('../data/kyYeuArticles').then((m) => setDocs(m.KY_YEU_DOCS)).catch(() => setFailed(true));
  }, [target, docs]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const doc = target.kind === 'doc' ? docs?.find((d) => d.id === target.id) : undefined;

  // Mở từ thẻ cá nhân thì cuộn tới chỗ nhắc tên đầu tiên.
  useEffect(() => {
    if (doc) box.current?.querySelector('mark')?.scrollIntoView({ block: 'center' });
  }, [doc]);

  return (
    <div className="vtf-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="ky-yeu-reader-title">
      <div className="vtf-speech-reader-modal ky-yeu-reader" ref={box} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Đóng cửa sổ đọc" autoFocus>
          <X size={20} />
        </button>
        <div className="speech-paper-sheet">
          {target.kind === 'letter' ? (
            <Letter id={target.id} />
          ) : doc ? (
            <Article doc={doc} highlight={target.highlight} />
          ) : (
            <p id="ky-yeu-reader-title">{failed ? 'Chưa tải được bài. Vui lòng kiểm tra mạng rồi thử lại.' : 'Đang tải bài…'}</p>
          )}
          <div className="speech-modal-footer">
            <button type="button" className="btn-secondary-outline" onClick={onClose}>
              <span>Đóng Cửa Sổ</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
