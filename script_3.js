
(()=>{
 const quiz=document.getElementById('quiz'), results=document.getElementById('results');
 window.backHome=function(){
  document.body.classList.remove('quiz-active');
  if(quiz){quiz.classList.add('hide');quiz.style.display='none';quiz.classList.remove('explanation-mode');}
  if(results){results.classList.add('hide');results.style.display='none';}
  const pager=document.getElementById('stagePager'), modules=document.getElementById('modules');
  if(pager)pager.classList.remove('hide');
  if(modules){modules.classList.remove('hide');modules.style.display='grid';}
  if(typeof renderModules==='function')renderModules();
  if(typeof updateStats==='function')updateStats();
  const heading=document.getElementById('moduleTitle');
  if(heading){try{heading.scrollIntoView({behavior:'smooth',block:'start'});}catch(e){heading.scrollIntoView();}}
 };
 window.exitQuiz=function(){window.backHome();};
 const oldStart=window.startStage,oldMixed=window.startMixed;
 window.startStage=function(i){if(typeof oldStart==='function')oldStart(i);if(quiz){quiz.classList.remove('hide');quiz.style.display='grid';}if(results){results.classList.add('hide');results.style.display='none';}};
 window.startMixed=function(){if(typeof oldMixed==='function')oldMixed();if(quiz){quiz.classList.remove('hide');quiz.style.display='grid';}if(results){results.classList.add('hide');results.style.display='none';}};
 const oldNext=window.nextQuestion;
 window.nextQuestion=function(){if(typeof oldNext==='function')oldNext();if(typeof qi!=='undefined'&&typeof qs!=='undefined'&&qi>=qs.length){if(quiz){quiz.classList.add('hide');quiz.style.display='none';}if(results){results.classList.remove('hide');results.style.display='block';}document.body.classList.remove('quiz-active');}};
 const close=document.querySelector('#quiz .quiz-bottom button[onclick*="exitQuiz"]');if(close){close.textContent='✕ クイズを閉じてステージ一覧へ';close.type='button';}
})();
