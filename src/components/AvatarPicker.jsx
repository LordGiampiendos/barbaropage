import { useRef } from 'react';
import { Button } from 'react-bootstrap';
import { FiCamera, FiX } from 'react-icons/fi';
import { t } from '../i18n';

/** Foto del profilo facoltativa: tocca il cerchio per sceglierla, la X per toglierla. */
export default function AvatarPicker({ preview, onChange, onRemove }) {
  const input = useRef(null);
  return (
    <div className="text-center mb-4">
      <div className="position-relative d-inline-block">
        <button type="button" className="avatar-picker" onClick={() => input.current?.click()} aria-label={t("Scegli una foto")}>
          {preview ? <img src={preview} alt="" referrerPolicy="no-referrer" /> : <FiCamera size={28} />}
        </button>
        {preview && (
          <Button size="sm" variant="danger" className="avatar-remove rounded-circle p-1 lh-1" onClick={() => { if (input.current) input.current.value = ''; onRemove(); }} aria-label={t("Rimuovi")}>
            <FiX />
          </Button>
        )}
      </div>
      <div className="small text-muted mt-2">{t("Foto profilo (facoltativa)")}</div>
      <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" hidden
        onChange={(e) => { const f = e.target.files?.[0]; if (f) onChange(f, URL.createObjectURL(f)); }} />
    </div>
  );
}
