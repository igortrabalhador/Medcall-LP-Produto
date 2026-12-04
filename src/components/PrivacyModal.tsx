import { useEffect, useRef } from "react";

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacyModalTitle"
      >
        <div className="modal-head">
          <h2 id="privacyModalTitle">Política de Privacidade e LGPD</h2>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
          >
            Fechar
          </button>
        </div>

        <div className="modal-body">
          <p>
            <strong>1. Finalidade da coleta:</strong> Os dados informados neste formulário (nome,
            WhatsApp, especialidade médica, faixa mensal de cirurgias, faixa de faturamento e
            previsão de início) são utilizados exclusivamente pela MedCall Concierge Médica para
            realizar o contato inicial, preparar a reunião de diagnóstico e apresentar a proposta
            adequada à sua operação cirúrgica.
          </p>
          <p>
            <strong>2. Base legal e consentimento:</strong> O tratamento ocorre mediante o seu
            consentimento expresso (Art. 7º, inciso I, da Lei nº 13.709/2018, LGPD) e para
            procedimentos preliminares relacionados a contrato (Art. 7º, inciso V).
          </p>
          <p>
            <strong>3. Compartilhamento e segurança:</strong> A MedCall não comercializa nem cede
            seus dados a terceiros para fins publicitários. As informações são acessadas apenas pela
            equipe responsável pelo diagnóstico e implantação.
          </p>
          <p>
            <strong>4. Direitos do titular e contato:</strong> Você pode solicitar confirmação de
            tratamento, atualização, revogação do consentimento ou exclusão dos seus dados a qualquer
            momento pelo e-mail <strong>medcallsolucoes@gmail.com</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
