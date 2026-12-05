import { useRef, useState, type FormEvent } from "react";
import { CLIENT_CONFIG, FORM_OPTIONS } from "../config/content";
import { AlertIcon, ArrowDiagonalIcon, CheckIcon } from "./Icons";

interface DiagnosticFormProps {
  instanceId: "topo" | "final";
  onOpenPrivacy: () => void;
}

interface FormErrors {
  nome?: string;
  whatsapp?: string;
  especialidade?: string;
  cirurgias?: string;
  faturamento?: string;
  inicio?: string;
  lgpd?: string;
}

function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  const split = digits.length > 10 ? 7 : 6;
  let out = `(${digits.slice(0, 2)}`;
  if (digits.length >= 3) out += `) ${digits.slice(2, split)}`;
  if (digits.length >= 7) out += `-${digits.slice(split)}`;
  return out;
}

export function DiagnosticForm({ instanceId, onOpenPrivacy }: DiagnosticFormProps) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [cirurgias, setCirurgias] = useState("");
  const [faturamento, setFaturamento] = useState("");
  const [inicio, setInicio] = useState("");
  const [lgpd, setLgpd] = useState(false);
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitErrorMsg, setSubmitErrorMsg] = useState("");

  const nomeRef = useRef<HTMLInputElement>(null);
  const zapRef = useRef<HTMLInputElement>(null);
  const espRef = useRef<HTMLInputElement>(null);
  const cirRef = useRef<HTMLSelectElement>(null);
  const fatRef = useRef<HTMLSelectElement>(null);
  const iniRef = useRef<HTMLSelectElement>(null);
  const lgpdRef = useRef<HTMLInputElement>(null);

  const id = (field: string) => `${instanceId}-${field}`;

  const clearFieldError = (field: keyof FormErrors) => {
    if (!errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitErrorMsg("");

    const nextErrors: FormErrors = {};
    if (nome.trim().length < 3) {
      nextErrors.nome = "Informe seu nome completo.";
    }
    if (whatsapp.replace(/\D/g, "").length < 10) {
      nextErrors.whatsapp = "Informe um WhatsApp válido com DDD.";
    }
    if (especialidade.trim().length < 2) {
      nextErrors.especialidade = "Informe sua especialidade cirúrgica.";
    }
    if (!cirurgias) {
      nextErrors.cirurgias = "Selecione a faixa de cirurgias por mês.";
    }
    if (!faturamento) {
      nextErrors.faturamento = "Selecione a faixa de faturamento mensal.";
    }
    if (!inicio) {
      nextErrors.inicio = "Selecione quando deseja iniciar.";
    }
    if (!lgpd) {
      nextErrors.lgpd = "É necessário aceitar a Política de Privacidade para continuar.";
    }

    setErrors(nextErrors);

    if (nextErrors.nome) return nomeRef.current?.focus();
    if (nextErrors.whatsapp) return zapRef.current?.focus();
    if (nextErrors.especialidade) return espRef.current?.focus();
    if (nextErrors.cirurgias) return cirRef.current?.focus();
    if (nextErrors.faturamento) return fatRef.current?.focus();
    if (nextErrors.inicio) return iniRef.current?.focus();
    if (nextErrors.lgpd) return lgpdRef.current?.focus();

    setStatus("submitting");

    if (website.trim() !== "") {
      setStatus("success");
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const webhookUrl =
      import.meta.env.VITE_FORM_WEBHOOK_URL?.trim() || CLIENT_CONFIG.formWebhookUrl.trim();

    const payload = {
      origem: instanceId,
      nome: nome.trim(),
      whatsapp,
      especialidade: especialidade.trim(),
      cirurgiasPorMes: cirurgias,
      faturamentoMensal: faturamento,
      quandoIniciar: inicio,
      consentimentoLgpd: lgpd,
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
      utmCampaign: params.get("utm_campaign") ?? "",
      utmContent: params.get("utm_content") ?? "",
      utmTerm: params.get("utm_term") ?? "",
      pagina: window.location.href,
      referrer: document.referrer,
      enviadoEm: new Date().toISOString(),
    };

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      if (webhookUrl) {
        const isAppsScript = webhookUrl.includes("script.google.com");
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: isAppsScript
            ? { "Content-Type": "text/plain;charset=utf-8" }
            : { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        if (!res.ok && res.type !== "opaque") {
          throw new Error("Falha ao registrar solicitação.");
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setSubmitErrorMsg(
        "Não foi possível concluir o envio agora. Tente novamente ou escreva para medcallsolucoes@gmail.com.",
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const resetForm = () => {
    setNome("");
    setWhatsapp("");
    setEspecialidade("");
    setCirurgias("");
    setFaturamento("");
    setInicio("");
    setLgpd(false);
    setErrors({});
    setSubmitErrorMsg("");
    setStatus("idle");
  };

  if (status === "success") {
    const firstWord =
      nome
        .trim()
        .split(/\s+/)
        .find((w) => !/^dra?\.?$/i.test(w)) ?? nome.trim();

    return (
      <div className="form-card" aria-live="polite">
        <div className="form-done">
          <span className="form-done-tick" aria-hidden="true">
            <CheckIcon />
          </span>
          <h3>Solicitação recebida, {firstWord}.</h3>
          <p>
            Nossa equipe recebeu seus dados e entrará em contato pelo WhatsApp{" "}
            <strong>{whatsapp}</strong> em até 1 dia útil para confirmar o horário da sua reunião de
            diagnóstico.
          </p>
          <div className="form-done-summary">
            <strong>Resumo enviado:</strong> {especialidade} · {cirurgias} · Início: {inicio}
          </div>
          <button type="button" className="btn btn-outline-light" onClick={resetForm}>
            Enviar nova solicitação
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <div className="form-card-head">
        <h3>Agende sua reunião de diagnóstico</h3>
        <p>Preencha os dados abaixo para nossa equipe preparar sua análise.</p>
      </div>

      <form className="diag-form" noValidate onSubmit={handleSubmit}>
        <div className="hp-field" aria-hidden="true">
          <label htmlFor={id("website")}>Site</label>
          <input
            id={id("website")}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={id("nome")}>Nome</label>
          <input
            ref={nomeRef}
            id={id("nome")}
            name="nome"
            type="text"
            autoComplete="name"
            placeholder="Dr(a). nome e sobrenome"
            maxLength={120}
            required
            disabled={status === "submitting"}
            value={nome}
            aria-invalid={!!errors.nome}
            aria-describedby={errors.nome ? id("err-nome") : undefined}
            onChange={(e) => {
              setNome(e.target.value);
              clearFieldError("nome");
            }}
          />
          {errors.nome && (
            <span className="field-err" id={id("err-nome")} role="alert">
              <AlertIcon />
              {errors.nome}
            </span>
          )}
        </div>

        <div className="form-row-2">
          <div className="field">
            <label htmlFor={id("whatsapp")}>WhatsApp</label>
            <input
              ref={zapRef}
              id={id("whatsapp")}
              name="whatsapp"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="(00) 00000-0000"
              maxLength={20}
              required
              disabled={status === "submitting"}
              value={whatsapp}
              aria-invalid={!!errors.whatsapp}
              aria-describedby={errors.whatsapp ? id("err-whatsapp") : undefined}
              onChange={(e) => {
                setWhatsapp(formatPhoneBR(e.target.value));
                clearFieldError("whatsapp");
              }}
            />
            {errors.whatsapp && (
              <span className="field-err" id={id("err-whatsapp")} role="alert">
                <AlertIcon />
                {errors.whatsapp}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor={id("especialidade")}>Especialidade</label>
            <input
              ref={espRef}
              id={id("especialidade")}
              name="especialidade"
              type="text"
              placeholder="Ex.: Ortopedia"
              maxLength={80}
              required
              disabled={status === "submitting"}
              value={especialidade}
              aria-invalid={!!errors.especialidade}
              aria-describedby={errors.especialidade ? id("err-especialidade") : undefined}
              onChange={(e) => {
                setEspecialidade(e.target.value);
                clearFieldError("especialidade");
              }}
            />
            {errors.especialidade && (
              <span className="field-err" id={id("err-especialidade")} role="alert">
                <AlertIcon />
                {errors.especialidade}
              </span>
            )}
          </div>
        </div>

        <div className="form-row-2">
          <div className="field">
            <label htmlFor={id("cirurgias")}>Cirurgias por mês</label>
            <select
              ref={cirRef}
              id={id("cirurgias")}
              name="cirurgias"
              required
              disabled={status === "submitting"}
              value={cirurgias}
              aria-invalid={!!errors.cirurgias}
              aria-describedby={errors.cirurgias ? id("err-cirurgias") : undefined}
              onChange={(e) => {
                setCirurgias(e.target.value);
                clearFieldError("cirurgias");
              }}
            >
              <option value="">Selecione a faixa</option>
              {FORM_OPTIONS.surgeriesPerMonth.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.cirurgias && (
              <span className="field-err" id={id("err-cirurgias")} role="alert">
                <AlertIcon />
                {errors.cirurgias}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor={id("faturamento")}>Faturamento mensal</label>
            <select
              ref={fatRef}
              id={id("faturamento")}
              name="faturamento"
              required
              disabled={status === "submitting"}
              value={faturamento}
              aria-invalid={!!errors.faturamento}
              aria-describedby={errors.faturamento ? id("err-faturamento") : undefined}
              onChange={(e) => {
                setFaturamento(e.target.value);
                clearFieldError("faturamento");
              }}
            >
              <option value="">Selecione a faixa</option>
              {FORM_OPTIONS.monthlyRevenue.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.faturamento && (
              <span className="field-err" id={id("err-faturamento")} role="alert">
                <AlertIcon />
                {errors.faturamento}
              </span>
            )}
          </div>
        </div>

        <div className="field">
          <label htmlFor={id("inicio")}>Quando deseja iniciar</label>
          <select
            ref={iniRef}
            id={id("inicio")}
            name="inicio"
            required
            disabled={status === "submitting"}
            value={inicio}
            aria-invalid={!!errors.inicio}
            aria-describedby={errors.inicio ? id("err-inicio") : undefined}
            onChange={(e) => {
              setInicio(e.target.value);
              clearFieldError("inicio");
            }}
          >
            <option value="">Selecione uma opção</option>
            {FORM_OPTIONS.startTimeline.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.inicio && (
            <span className="field-err" id={id("err-inicio")} role="alert">
              <AlertIcon />
              {errors.inicio}
            </span>
          )}
        </div>

        <div className="lgpd-box">
          <label className="lgpd-label" htmlFor={id("lgpd")}>
            <input
              ref={lgpdRef}
              id={id("lgpd")}
              name="lgpd"
              type="checkbox"
              checked={lgpd}
              disabled={status === "submitting"}
              aria-invalid={!!errors.lgpd}
              aria-describedby={errors.lgpd ? id("err-lgpd") : undefined}
              onChange={(e) => {
                setLgpd(e.target.checked);
                clearFieldError("lgpd");
              }}
            />
            <span>
              Concordo com o tratamento dos meus dados para agendamento do diagnóstico conforme a{" "}
              <button
                type="button"
                className="lgpd-link-btn"
                onClick={onOpenPrivacy}
              >
                Política de Privacidade
              </button>
              .
            </span>
          </label>
          {errors.lgpd && (
            <span className="field-err" id={id("err-lgpd")} role="alert">
              <AlertIcon />
              {errors.lgpd}
            </span>
          )}
        </div>

        {status === "error" && submitErrorMsg && (
          <div className="form-submit-err" role="alert">
            {submitErrorMsg}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={status === "submitting"}
          data-magnetic
        >
          {status === "submitting" ? "Enviando solicitação..." : "Quero agendar minha reunião"}
          {status !== "submitting" && <ArrowDiagonalIcon />}
        </button>
      </form>
    </div>
  );
}
