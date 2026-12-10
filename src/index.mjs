#!/usr/bin/env node

const name = process.argv[2] ?? "мир";
const today = new Date().toLocaleDateString("ru-RU", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

console.log(`Привет, ${name}! Сегодня ${today}`);
console.log("Этот файл — часть демо-репозитория AcpGram.");
