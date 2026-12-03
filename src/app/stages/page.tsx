"use client";

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Calendar, Phone, Mail, MapPin, CheckCircle, Clock, User, PhoneCall, AlertTriangle, Loader2, Award, MessageSquare } from 'lucide-react';
import { fetchStages, StageSession, fetchSiteContent, SiteContent, DEFAULT_SITE_CONTENT, getInitialStages, getInitialSiteContent } from '@/lib/dataService';
import {
  sanitizeFormRecord,
  checkRateLimit,
  validatePhone,
  validateBirthDate,
  validateFutureDate,
  validateRequired
} from '@/lib/security';
import { useConfirmPoster } from '@/components/ui/ConfirmPosterModal';

export default function Stages() {
  const { showConfirmed } = useConfirmPoster();
  const [stages, setStages] = useState<StageSession[]>(() => getInitialStages());
  const [siteContent, setSiteContent] = useState<SiteContent>(() => getInitialSiteContent());
  const [stageFormData, setStageFormData] = useState({
    nom: '', prenom: '', dob: '', tel: '', photo: '', stage: '', payment_mode: 'Paiement Direct (Comptant / Virement)', note: ''
  });
  const [rdvFormData, setRdvFormData] = useState({
    parentNom: '', enfantNom: '', tel: '', date: '', heure: '', raison: 'Inscription académique'
  });

  const [stageSubmitted, setStageSubmitted] = useState(false);
  const [stageSummary, setStageSummary] = useState('');
  const [rdvSubmitted, setRdvSubmitted] = useState(false);
  const [rdvSummary, setRdvSummary] = useState('');
  const [stageErrors, setStageErrors] = useState<string[]>([]);
  const [rdvErrors, setRdvErrors] = useState<string[]>([]);
  const [isStageSubmitting, setIsStageSubmitting] = useState(false);
  const [isRdvSubmitting, setIsRdvSubmitting] = useState(false);

  useEffect(() => {
    fetchStages().then(data => {
      if (data) setStages(data);
    });
    fetchSiteContent().then(content => {
      if (content) setSiteContent(content);
    });
  }, []);

  const handleStageChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setStageFormData({ ...stageFormData, [e.target.name]: e.target.value });
    if (stageErrors.length > 0) setStageErrors([]);
  };

  const handleRdvChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setRdvFormData({ ...rdvFormData, [e.target.name]: e.target.value });
    if (rdvErrors.length > 0) setRdvErrors([]);
  };

  const handleStageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStageErrors([]);

    // 1. Validation Stricte de Sécurité et Conformité
    const errors: string[] = [];

    const vNom = validateRequired(stageFormData.nom, "Nom de l'enfant", 2);
    if (!vNom.valid && vNom.error) errors.push(vNom.error);

    const vPrenom = validateRequired(stageFormData.prenom, "Prénom de l'enfant", 2);
    if (!vPrenom.valid && vPrenom.error) errors.push(vPrenom.error);

    const vDob = validateBirthDate(stageFormData.dob, 3, 20);
    if (!vDob.valid && vDob.error) errors.push(vDob.error);

    const vTel = validatePhone(stageFormData.tel, "téléphone du responsable");
    if (!vTel.valid && vTel.error) errors.push(vTel.error);

    const vStage = validateRequired(stageFormData.stage, "Session de stage", 2);
    if (!vStage.valid && vStage.error) errors.push(vStage.error);

    if (errors.length > 0) {
      setStageErrors(errors);
      return;
    }

    // 2. Protection anti-flood
    const rateCheck = checkRateLimit('stage_registration', 3000);
    if (!rateCheck.allowed) {
      setStageErrors([`Veuillez patienter encore ${rateCheck.remainingSeconds} seconde(s) avant de soumettre à nouveau.`]);
      return;
    }

    setIsStageSubmitting(true);

    try {
      const sanitized = sanitizeFormRecord(stageFormData);
      const combinedNote = sanitized.payment_mode
        ? `[Mode de paiement: ${sanitized.payment_mode}] ${sanitized.note || ''}`.trim()
        : sanitized.note;

      const summary = [
        'PRÉ-INSCRIPTION STAGE - CONDOR FC',
        `Enfant: ${sanitized.prenom} ${sanitized.nom}`,
        `Date de naissance: ${sanitized.dob}`,
        `Téléphone: ${sanitized.tel}`,
        `Session: ${sanitized.stage}`,
        combinedNote ? `Note: ${combinedNote}` : ''
      ].filter(Boolean).join('\n');

      setStageSummary(summary);
      setStageSubmitted(true);
      showConfirmed("Votre pré-inscription est prête ! Envoyez-la directement au secrétariat via WhatsApp ou courriel.", "CONFIRMÉ");
    } catch (err: any) {
      setStageErrors([err?.message || "Une erreur inattendue est survenue."]);
    } finally {
      setIsStageSubmitting(false);
    }
  };

  const handleRdvSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRdvErrors([]);

    // 1. Validation Stricte du Rendez-vous
    const errors: string[] = [];

    const vParent = validateRequired(rdvFormData.parentNom, "Nom du parent", 2);
    if (!vParent.valid && vParent.error) errors.push(vParent.error);

    const vEnfant = validateRequired(rdvFormData.enfantNom, "Nom & prénom de l'enfant", 2);
    if (!vEnfant.valid && vEnfant.error) errors.push(vEnfant.error);

    const vTel = validatePhone(rdvFormData.tel, "numéro de téléphone");
    if (!vTel.valid && vTel.error) errors.push(vTel.error);

    const vDate = validateFutureDate(rdvFormData.date);
    if (!vDate.valid && vDate.error) errors.push(vDate.error);

    const vHeure = validateRequired(rdvFormData.heure, "Heure souhaitée", 2);
    if (!vHeure.valid && vHeure.error) errors.push(vHeure.error);

    if (errors.length > 0) {
      setRdvErrors(errors);
      return;
    }

    // 2. Protection anti-flood
    const rateCheck = checkRateLimit('rdv_booking', 3000);
    if (!rateCheck.allowed) {
      setRdvErrors([`Veuillez patienter encore ${rateCheck.remainingSeconds} seconde(s) avant de réserver à nouveau.`]);
      return;
    }

    setIsRdvSubmitting(true);

    try {
      const sanitized = sanitizeFormRecord(rdvFormData);

      const summary = [
        'DEMANDE DE RENDEZ-VOUS - CONDOR FC',
        `Parent: ${sanitized.parentNom}`,
        `Enfant: ${sanitized.enfantNom}`,
        `Téléphone: ${sanitized.tel}`,
        `Date souhaitée: ${sanitized.date} à ${sanitized.heure}`,
        `Motif: ${sanitized.raison}`
      ].join('\n');

      setRdvSummary(summary);
      setRdvSubmitted(true);
      showConfirmed("Votre demande de rendez-vous est prête ! Envoyez-la au secrétariat via WhatsApp ou courriel.", "CONFIRMÉ");
    } catch (err: any) {
      setRdvErrors([err?.message || "Une erreur inattendue est survenue."]);
    } finally {
      setIsRdvSubmitting(false);
    }
  };

  const sectionTitleStyle = {
    fontFamily: 'var(--font-heading)',
    fontSize: '2rem',
    textTransform: 'uppercase' as const,
    borderBottom: '2px solid #ddd',
    paddingBottom: '10px',
    marginBottom: '1.5rem',
    color: 'var(--clr-black)',
  };

  const labelStyle = { display: 'block', fontSize: '0.85rem', textTransform: 'uppercase' as const, letterSpacing: '1px', marginBottom: '8px', color: 'var(--clr-gray)' };
  const inputStyle = { width: '100%', padding: '12px 16px', background: 'white', border: '1px solid #ddd', borderRadius: '8px', color: 'var(--clr-black)', fontSize: '1rem', outline: 'none', marginBottom: '1rem' };

  return (
    <div style={{ flex: 1, marginTop: '80px', background: '#f8f9fa', minHeight: '100vh' }}>

      {/* Page Header */}
      <section
        className="section-padding bg-black text-white"
        style={{
          textAlign: 'center',
          padding: '120px 0 80px',
          background: `linear-gradient(rgba(17,17,17,0.7), rgba(17,17,17,0.9)), url(${siteContent.stages_hero_bg || '/uploads/site-data-stages_hero_bg.webp'}) center/cover no-repeat`
        }}
      >
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} style={{ position: 'relative', zIndex: 10 }}>
          <span style={{ color: 'var(--clr-primary)', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: 'bold' }}>Développement & Apprentissage</span>
          <h1 className="hero-title" style={{ color: 'white', fontSize: '3.5rem', marginTop: '10px' }}>Stages & Pré-inscriptions</h1>
          <p style={{ fontSize: '1.2rem', color: '#ccc', maxWidth: '700px', margin: '15px auto 0' }}>Offrez à vos enfants l'opportunité de s'entraîner comme des professionnels lors de nos sessions de vacances intensives.</p>
        </motion.div>
      </section>

      {/* Main Container */}
      <div className="container" style={{ padding: '4rem var(--sp-lg)' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '3rem', alignItems: 'start' }}>

          {/* Left Column: Stage Info & Pre-inscription */}
          <div>

            {/* 1. Informations sur les Stages (Dynamiques) */}
            <section style={{ marginBottom: '4rem' }}>
              <h2 style={sectionTitleStyle}>Prochains Stages de Vacances</h2>
              {stages.length === 0 ? (
                <div style={{ background: 'white', padding: '2.5rem', borderRadius: '12px', border: '1px solid #eee', textAlign: 'center' }}>
                  <Calendar size={48} color="var(--clr-primary)" style={{ margin: '0 auto 1rem' }} />
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Aucune session de stage ouverte pour le moment</h3>
                  <p style={{ color: '#666', maxWidth: '500px', margin: '0 auto' }}>
                    Les prochaines sessions de stages de vacances (Pâques, Été) seront publiées ici dès leur ouverture officielle.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  {stages.map((camp, i) => (
                    <motion.div
                      key={camp.id || i}
                      style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.02)', border: '1px solid #eee', borderLeft: '5px solid var(--clr-primary)' }}
                      whileHover={{ y: -3 }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>{camp.title}</h3>
                        <span style={{ color: 'var(--clr-primary)', fontWeight: 'bold', fontSize: '1.2rem' }}>{camp.price}</span>
                      </div>
                      <p style={{ color: '#555', lineHeight: 1.6, marginBottom: '1.5rem' }}>{camp.description}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', fontSize: '0.9rem', color: 'var(--clr-gray)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={16} /> {camp.dates}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={16} /> {camp.time_schedule}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><User size={16} /> Catégorie : {camp.categories}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </section>

            {/* 2. Formulaire de Pré-inscription */}
            <section style={{ background: 'white', padding: '3rem', borderRadius: '16px', border: '1px solid #eee', boxShadow: '0 8px 30px rgba(0,0,0,0.03)' }}>
              <h2 style={sectionTitleStyle}>Formulaire de Pré-inscription</h2>

              {stageSubmitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: '#155724' }}>
                  <CheckCircle size={64} color="green" style={{ margin: '0 auto 1.2rem' }} />
                  <h3>Demande de Pré-inscription Prête !</h3>
                  <p style={{ color: '#555', margin: '10px 0 1.5rem' }}>Transmettez votre demande directement au secrétariat du club via WhatsApp ou courriel :</p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
                    <a
                      href={`https://wa.me/50948777143?text=${encodeURIComponent(stageSummary)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
                    >
                      <MessageSquare size={18} /> Envoyer via WhatsApp
                    </a>
                    <a
                      href={`mailto:condorecoledefootball@gmail.com?subject=${encodeURIComponent('Pré-inscription Stage Condor FC')}&body=${encodeURIComponent(stageSummary)}`}
                      className="btn btn-outline"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#111', borderColor: '#cbd5e1' }}
                    >
                      <Mail size={18} /> Envoyer par Courriel
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStageSubmitted(false);
                      setStageSummary('');
                    }}
                    style={{ background: 'transparent', border: 'none', color: '#64748b', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.88rem' }}
                  >
                    Nouvelle pré-inscription
                  </button>
                </div>
              ) : (
                <form onSubmit={handleStageSubmit}>
                  {stageErrors.length > 0 && (
                    <div style={{ background: '#fef2f2', border: '1px solid #ef4444', borderRadius: '8px', padding: '15px', marginBottom: '20px', color: '#991b1b', fontSize: '0.9rem' }}>
                      <p style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <AlertTriangle size={18} /> Veuillez corriger les points suivants :
                      </p>
                      <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {stageErrors.map((err, idx) => (
                          <li key={idx}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={labelStyle}>Nom de l'enfant</label>
                      <input type="text" name="nom" required value={stageFormData.nom} onChange={handleStageChange} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Prénom de l'enfant</label>
                      <input type="text" name="prenom" required value={stageFormData.prenom} onChange={handleStageChange} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Date de naissance</label>
                      <input type="date" name="dob" required value={stageFormData.dob} onChange={handleStageChange} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Téléphone Responsable</label>
                      <input type="tel" name="tel" required value={stageFormData.tel} onChange={handleStageChange} style={inputStyle} placeholder="Ex: +509 3123 4567" />
                    </div>
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={labelStyle}>Choisir la session de Stage</label>
                    <select name="stage" required value={stageFormData.stage} onChange={handleStageChange} style={inputStyle}>
                      <option value="">-- Sélectionner une session --</option>
                      {stages.length > 0 ? (
                        stages.map((camp, idx) => (
                          <option key={camp.id || idx} value={camp.title}>{camp.title} ({camp.categories})</option>
                        ))
                      ) : (
                        <option value="Pré-inscription Session Prochaine">Session Prochaine (Générale)</option>
                      )}
                    </select>
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={labelStyle}>Modalité de Paiement & Demande de Bourse</label>
                    <select name="payment_mode" required value={stageFormData.payment_mode} onChange={handleStageChange} style={{ ...inputStyle, padding: '14px' }}>
                      <option value="Paiement Direct (Comptant / Virement)">Paiement Direct (Comptant au secrétariat / Virement)</option>
                      <option value="Demande de Bourse Stage (Aide financière Condor)">Demande de Bourse Stage (Aide financière Condor)</option>
                      <option value="Demande de Bourse d'Excellence (Prise en charge à 100%)">Demande de Bourse d'Excellence (Prise en charge à 100%)</option>
                      <option value="Paiement Échelonné (2 versements sans frais)">Paiement Échelonné (2 versements sans frais)</option>
                      <option value="Prise en charge Partenaire / Parrainage">Prise en charge Partenaire / Parrainage</option>
                    </select>
                  </div>

                  {stageFormData.payment_mode?.includes('Bourse') && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        background: '#fffbeb',
                        border: '1px solid #fde68a',
                        borderRadius: '10px',
                        padding: '14px 18px',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px'
                      }}
                    >
                      <Award size={22} color="#b45309" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <div style={{ fontWeight: 'bold', color: '#b45309', fontSize: '0.9rem', marginBottom: '2px' }}>
                          Programme Bourses & Solidarité Stages Condor
                        </div>
                        <p style={{ margin: 0, color: '#92400e', fontSize: '0.82rem', lineHeight: 1.5 }}>
                          Le Condor FC offre des opportunités de bourses d'accès pour permettre à chaque passionné de participer aux stages intensifs. Votre demande sera examinée avec bienveillance dès réception.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={labelStyle}>Remarques ou Besoins Particuliers (Optionnel)</label>
                    <textarea name="note" value={stageFormData.note} onChange={handleStageChange} style={{ ...inputStyle, minHeight: '100px' }} placeholder="Allergies, niveau de pratique, attentes..." />
                  </div>

                  <button
                    type="submit"
                    disabled={isStageSubmitting}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                  >
                    {isStageSubmitting ? (
                      <>
                        <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> Envoi en cours...
                      </>
                    ) : (
                      "Envoyer la Pré-inscription"
                    )}
                  </button>
                </form>
              )}
            </section>

          </div>

          {/* Right Column: Book Appointment Widget */}
          <aside>
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '16px', border: '1px solid #eee', boxShadow: '0 8px 30px rgba(0,0,0,0.03)', position: 'sticky', top: '100px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem', color: 'var(--clr-primary)' }}>
                <PhoneCall size={24} />
                <h3 style={{ margin: 0, textTransform: 'uppercase', fontFamily: 'var(--font-heading)' }}>Rendez-vous Administratif</h3>
              </div>
              <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '2rem' }}>
                Vous souhaitez inscrire votre enfant, visiter nos installations au Parc Delmas ou rencontrer le directeur sportif ? Réservez votre créneau directement.
              </p>

              {rdvSubmitted ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0', color: '#155724' }}>
                  <CheckCircle size={48} color="green" style={{ margin: '0 auto 1rem' }} />
                  <h4>Demande de Rendez-vous Prête !</h4>
                  <p style={{ color: '#555', fontSize: '0.9rem', margin: '6px 0 1.2rem' }}>Envoyez votre créneau au secrétariat via WhatsApp ou courriel :</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1rem' }}>
                    <a
                      href={`https://wa.me/50948777143?text=${encodeURIComponent(rdvSummary)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', textDecoration: 'none' }}
                    >
                      <MessageSquare size={16} /> Confirmer sur WhatsApp
                    </a>
                    <a
                      href={`mailto:condorecoledefootball@gmail.com?subject=${encodeURIComponent('Rendez-vous Administratif Condor FC')}&body=${encodeURIComponent(rdvSummary)}`}
                      className="btn btn-outline"
                      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', textDecoration: 'none', color: '#111', borderColor: '#cbd5e1' }}
                    >
                      <Mail size={16} /> Envoyer par Courriel
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRdvSubmitted(false);
                      setRdvSummary('');
                    }}
                    style={{ background: 'transparent', border: 'none', color: '#64748b', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.85rem' }}
                  >
                    Modifier la demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRdvSubmit}>
                  {rdvErrors.length > 0 && (
                    <div style={{ background: '#fef2f2', border: '1px solid #ef4444', borderRadius: '8px', padding: '12px', marginBottom: '15px', color: '#991b1b', fontSize: '0.85rem' }}>
                      <p style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                        <AlertTriangle size={16} /> Erreur :
                      </p>
                      <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        {rdvErrors.map((err, idx) => (
                          <li key={idx}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <label style={labelStyle}>Nom du Parent</label>
                    <input type="text" name="parentNom" required value={rdvFormData.parentNom} onChange={handleRdvChange} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Nom & Prénom de l'Enfant</label>
                    <input type="text" name="enfantNom" required value={rdvFormData.enfantNom} onChange={handleRdvChange} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Numéro de Téléphone</label>
                    <input type="tel" name="tel" required value={rdvFormData.tel} onChange={handleRdvChange} style={inputStyle} placeholder="+509..." />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={labelStyle}>Date souhaitée</label>
                      <input type="date" name="date" required value={rdvFormData.date} onChange={handleRdvChange} style={inputStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Heure souhaitée</label>
                      <input type="time" name="heure" required value={rdvFormData.heure} onChange={handleRdvChange} style={inputStyle} />
                    </div>
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={labelStyle}>Motif du RDV</label>
                    <select name="raison" value={rdvFormData.raison} onChange={handleRdvChange} style={inputStyle}>
                      <option value="Inscription académique">Inscription académique annuelle</option>
                      <option value="Information stages">Renseignements sur les stages</option>
                      <option value="Entretien staff">Entretien avec l'équipe technique</option>
                      <option value="Autre">Autre demande</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={isRdvSubmitting}
                    className="btn btn-outline"
                    style={{ width: '100%', borderColor: 'var(--clr-primary)', color: 'var(--clr-primary)', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                  >
                    {isRdvSubmitting ? (
                      <>
                        <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Réservation en cours...
                      </>
                    ) : (
                      "Confirmer le Rendez-vous"
                    )}
                  </button>
                </form>
              )}

              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid #eee', fontSize: '0.9rem', color: '#777' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <MapPin size={16} /> Entrée Delmas 77 (côté BIWI)
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Phone size={16} /> +509 3737 4004 / +509 4676 0404
                </div>
              </div>
            </div>
          </aside>

        </div>

      </div>

    </div>
  );
}
