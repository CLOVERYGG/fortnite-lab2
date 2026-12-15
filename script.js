const sentence = document.getElementById('sentence');
document.getElementById('shorten').onclick = () => {
 const result = sentence.value.replace(/\p{L}{8,}/gu, '').replace(/[ \t]+/g,' ').replace(/ +([,.!?;:])/g,'$1').trim();
 alert(result || 'Нет оставшегося текста');
};
document.getElementById('frequent').onclick = () => {
 const letters = sentence.value.toLowerCase().match(/\p{L}/gu) || [];
 const counts = new Map();
 for (const letter of letters) counts.set(letter,(counts.get(letter)||0)+1);
 const max = Math.max(0,...counts.values());
 const winners = [...counts].filter(([letter,count])=>count===max).map(([letter])=>letter);
 alert(max ? `Наиболее частые буквы: ${winners.join(', ')}. Количество: ${max}` : 'В тексте нет букв');
};
document.querySelectorAll('[data-bg]').forEach(button => button.onclick = () => {document.body.style.backgroundColor = button.dataset.bg;});
