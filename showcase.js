/* Browser-only interactive examples; no analytics events, network calls or real client data. */
(() => {
  'use strict';
  const root = document.getElementById('showcase');
  if (!root) return;
  const scenarios = {
    web: {
      appTitle:'Monthly website report',caption:'November, for a made-up bakery',
      kpis:[['Website visits','1,240'],['WhatsApp taps','64'],['Times seen on Google','8,300']],
      chartTitle:'Visits from Google, by what people typed',rows:[['birthday cake surulere','118',100],['cake delivery lagos','74',62.7],['10 inch cake price','39',33.1]],
      insight:'39 visits came from people looking for a price that isn’t on the website. Add a price page.',
      service:'online-presence.html',serviceText:'See how we run your online presence',
      update:'The bakery and its numbers are made up.'
    },
    reporting: {
      appTitle:'This week’s jobs',caption:'One page instead of five spreadsheets',
      kpis:[['Jobs this week','25'],['Finished','18'],['Stuck','2']],
      chartTitle:'Where the jobs are',rows:[['Finished','18',72],['Being done','5',20],['Stuck','2',8]],
      insight:'Two jobs are stuck. Agree who will follow them up.',
      service:'services/data-analytics.html',serviceText:'See how we set up your records',
      update:'The team and its numbers are made up.'
    },
    automation: {
      appTitle:'Requests from customers',caption:'Sorted as they come in, so none get lost',
      kpis:[['Came in today','8'],['Ready to answer','6'],['Need a person','2']],
      chartTitle:'What happens to each request',rows:[['Ready to answer','6',75],['Need a person','2',25]],
      insight:'Someone on your team looks at the two requests before a reply goes out.',
      service:'services/workflow-automation.html',serviceText:'See how we automate admin',
      update:'The requests are made up, and no messages are sent.'
    }
  };
  const tabs = [...root.querySelectorAll('[role="tab"][data-showcase]')];
  const panel = document.getElementById('showcase-panel');
  const text = (id,value) => { const el=document.getElementById(id); if(el) el.textContent=value; };
  const link = document.getElementById('showcase-service-link');
  const rows = document.getElementById('showcase-chart-rows');
  let active = 'reporting';

  function choose(key, focus) {
    const example=scenarios[key];
    if (!example || !panel) return;
    active=key;
    for(const tab of tabs) {
      const chosen=tab.dataset.showcase===key;
      tab.setAttribute('aria-selected',String(chosen));
      tab.tabIndex=chosen?0:-1;
      if(chosen) {
        panel.setAttribute('aria-labelledby',tab.id);
        if(focus) tab.focus();
      }
    }
    text('showcase-app-title',example.appTitle);
    text('showcase-preview-caption',example.caption);
    text('showcase-chart-title',example.chartTitle);
    text('showcase-update',example.update);
    link.href=example.service;
    link.textContent=example.serviceText;
    example.kpis.forEach(([label,value],i)=>{
      text('showcase-kpi-label-'+i,label);
      text('showcase-kpi-value-'+i,value);
    });
    rows.replaceChildren();
    for(const [label,value,percentage] of example.rows) {
      const wrapper=document.createElement('div');wrapper.className='showcase-chart-row';
      const caption=document.createElement('span');caption.textContent=label;
      const track=document.createElement('div');track.className='showcase-track';
      const fill=document.createElement('i');fill.style.width=percentage+'%';
      track.appendChild(fill);
      const metric=document.createElement('strong');metric.textContent=value;
      wrapper.append(caption,metric,track);
      rows.appendChild(wrapper);
    }
    text('showcase-insight-text',example.insight);
  }

  tabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>choose(tab.dataset.showcase,false));
    tab.addEventListener('keydown',event=>{
      let next=null;
      if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%tabs.length;
      else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+tabs.length-1)%tabs.length;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=tabs.length-1;
      if(next===null)return;
      event.preventDefault();
      choose(tabs[next].dataset.showcase,true);
    });
  });
})();
