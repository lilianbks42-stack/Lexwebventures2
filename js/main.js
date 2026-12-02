// LEX Web Ventures: mobile menu, service pre-select, mailto form.
(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);});
  m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded','false');}});
  document.querySelectorAll('[data-service]').forEach(function(a){
    a.addEventListener('click',function(){document.getElementById('service').value=a.dataset.service;});
  });
  document.getElementById('form').addEventListener('submit',function(e){
    e.preventDefault();var f=e.target;
    var body='Name: '+f.name.value+'\nEmail: '+f.email.value+'\nBusiness: '+(f.business.value||'-')+'\nService: '+f.service.value+'\n\n'+f.message.value;
    location.href='mailto:lexwebventures@gmail.com?subject='+encodeURIComponent('Enquiry: '+f.service.value)+'&body='+encodeURIComponent(body);
  });
})();
