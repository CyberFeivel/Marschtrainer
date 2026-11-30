// =====================================================================
//  Marschtrainer – Einstellungen
// =====================================================================
//
//  OHNE KONTO (Standard):
//    Nichts ändern. Die App speichert alles auf dem Gerät.
//
//  MIT KONTO (Benutzername + Passwort, ohne E-Mail, gratis über Firebase):
//    Siehe Anleitung, Teil B. Dort kopierst du in der Firebase-Konsole
//    einen Block, der so aussieht:  { apiKey: "...", authDomain: "...", ... }
//    Ersetze unten das Wort  null  durch diesen Block (mit den { }).
//
//    Beispiel:
//    window.MT_FIREBASE = {
//      apiKey: "AIzaSy...",
//      authDomain: "marschtrainer-1234.firebaseapp.com",
//      projectId: "marschtrainer-1234",
//      storageBucket: "marschtrainer-1234.firebasestorage.app",
//      messagingSenderId: "123456789012",
//      appId: "1:123456789012:web:abcdef123456"
//    };
//
//  Der apiKey darf öffentlich sein. Geschützt werden die Daten durch
//  die Regeln aus der Datei firestore.rules.
// =====================================================================

window.MT_STANDALONE = true;

window.MT_FIREBASE = null;

// Wer betreibt diese Seite? Steht in der App unter «Sicherung» bei Datenschutz.
// Beispiel: window.MT_BETREIBER = "Vorname Nachname, Kontakt: name@beispiel.ch";
window.MT_BETREIBER = "";
