// transcriere/pad.xml: fișierul PAD (Portable Application Description) citit de cataloagele de programe, de ex. Softpedia.
// Versiunea, mărimea și adresa vin din config/descarcari.json. Rulare: node scripts/genereaza-pad.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/sablon.mjs';
const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/descarcari.json'), 'utf8')).completa;
const pl = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/plati.json'), 'utf8'));
if (!d || !/^https:/.test(d.url || '') || !d.marime_octeti) throw new Error('config/descarcari.json: lipsesc datele descărcării BOBO Transcriere');
const x = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const el = (o, n = 1) => Object.entries(o).map(([k, v]) => '\t'.repeat(n) + (v && typeof v === 'object' ? `<${k}>\n${el(v, n + 1)}\n${'\t'.repeat(n)}</${k}>` : `<${k}>${x(v)}</${k}>`)).join('\n');
const [a, l, z] = (d.data || new Date().toISOString().slice(0, 10)).split('-');
const S = 'https://bobobrowser.eu', T = S + '/transcriere/';
const scurt = 'Turns audio and video into text on your own Windows PC, tuned for Romanian.';
const lung = `BOBO Transcriere is a Windows program that turns recordings into text locally, on your own computer. Audio and video files are not uploaded to any server. It is tuned for Romanian (correct diacritics, punctuation, filler words removed) and also recognises the other languages supported by the Whisper speech model. It writes the text in the language spoken; it does not translate.

Features: common audio and video formats, YouTube, Facebook, Instagram and TikTok links, speaker separation done offline, personal dictionary, overnight queue, editor synchronised with the sound, export to TXT, DOCX, PDF, SRT and VTT. Interface in Romanian and English.

All features are free for 30 days, with no card and no e-mail. After that, recordings of up to 5 minutes stay free, and longer ones need a one-time lifetime licence. There is no subscription.

Use it only for content you have the right to process.`;
const mb = d.marime_octeti / 1048576;
const o = {
  MASTER_PAD_VERSION_INFO: { MASTER_PAD_VERSION: '4.0', MASTER_PAD_INFO: 'Portable Application Description' },
  Company_Info: { Company_Name: 'BOBO Soft (Denciuț Grigore Bogdan I.I.)', City_Town: 'Baia Mare', Country: 'Romania', Company_WebSite_URL: S + '/', Contact_Info: { Contact_Email: 'grigore.bobo.d@gmail.com', Sales_Email: 'grigore.bobo.d@gmail.com', Support_Email: 'grigore.bobo.d@gmail.com' } },
  Program_Info: {
    Program_Name: 'BOBO Transcriere', Program_Version: d.versiune, Program_Release_Month: l, Program_Release_Day: z, Program_Release_Year: a,
    Program_Cost_Other_Code: 'EUR', Program_Cost_Other: pl.pret_eur.replace(/[^\d,]/g, '').replace(',', '.'), Program_Type: 'Shareware', Program_Release_Status: 'New Release', Program_Install_Support: 'Install and Uninstall',
    Program_OS_Support: 'Windows 10,Windows 11', Program_Language: 'Romanian,English',
    File_Info: { File_Size_Bytes: d.marime_octeti, File_Size_K: Math.round(d.marime_octeti / 1024), File_Size_MB: mb.toFixed(2) },
    Program_Category_Class: 'Audio & Multimedia::Speech',
  },
  Program_Descriptions: { English: { Keywords: 'transcription, speech to text, Romanian, audio to text, subtitles, SRT, Whisper, offline', Char_Desc_45: 'Local audio and video transcription', Char_Desc_80: scurt, Char_Desc_2000: lung } },
  Web_Info: {
    Application_URLs: { Application_Info_URL: T, Application_Order_URL: T + 'preturi/', Application_Screenshot_URL: T + 'img/editor-podcast.jpg', Application_Icon_URL: S + '/icon-192.png', Application_XML_File_URL: T + 'pad.xml' },
    Download_URLs: { Primary_Download_URL: d.url },
  },
  Permissions: { Distribution_Permissions: 'Catalogues may list the program and link to the official download free of charge. Hosting, selling or repackaging the installer needs our written permission.', EULA: T + 'en/legal/eula/' },
};
for (const [k, n] of [['Char_Desc_45', 45], ['Char_Desc_80', 80], ['Char_Desc_2000', 2000]]) if (o.Program_Descriptions.English[k].length > n) throw new Error(`${k}: peste ${n} caractere`);
fs.writeFileSync(path.join(ROOT, 'transcriere/pad.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<XML_DIZ_INFO>\n${el(o)}\n</XML_DIZ_INFO>\n`);
console.log('transcriere/pad.xml', d.versiune, mb.toFixed(1) + ' MB');
