export const LEADER_KEY = "an-leader-seen";
/**
 * Inline <head> script:
 *  - `js`: JS is available (scroll reveals may hide content until animated)
 *  - `show-leader`: first visit → countdown leader covers the hero (hero stays painted underneath for LCP)
 *  - `hero-wait`: repeat visit → secondary hero lines wait for their fade-in (failsafe after 3s)
 */
export const HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!sessionStorage.getItem('${LEADER_KEY}')){d.classList.add('show-leader')}else{d.classList.add('hero-wait');setTimeout(function(){d.classList.remove('hero-wait')},3000)}}catch(e){}})();`;
