// ============================================================
//  CONFIGURAÇÃO DO QUIZ — IFAL Campus Marechal Deodoro
// ============================================================

// 1) Dados do projeto Firebase deste quiz (projeto separado do quiz da ETEADC)
//    Console do Firebase > Configurações do projeto > Seus apps > App da Web
export const firebaseConfig = {
  apiKey: "AIzaSyCEwg1kB7vdZ0mmoQGVVpi_f4BS3fC8HIQ",
  authDomain: "quiz-ifal.firebaseapp.com",
  projectId: "quiz-ifal",
  storageBucket: "quiz-ifal.firebasestorage.app",
  messagingSenderId: "741326135931",
  appId: "1:741326135931:web:de41e6edc08a61455238de"
};

// 2) E-mail(s) Google que podem abrir a tela do professor.
//    Use o mesmo e-mail no arquivo firestore.rules (regras do Firestore).
export const PROFESSOR_EMAILS = ["arthur.lima@ufape.edu.br"];

// 3) Limite de estudantes por partida
export const MAX_JOGADORES = 100;

// 4) Identidade da instituição
export const INST = {
  id: "ifal-md",
  sigla: "IFAL",
  nome: "Instituto Federal de Alagoas – Campus Marechal Deodoro",
  titulo: "Desenvolvimento de Sistemas",
  quizNome: "Quiz de Desenvolvimento de Sistemas",
  rodape: "Curso Técnico em Desenvolvimento de Sistemas • IFAL Campus Marechal Deodoro • Prof. Arthur Lima",
  logo: "logo-ifal.png",
  icone: "icone-if.png",
  exemploSala: "Ex.: 2º ano – Programação Orientada a Objetos"
};
