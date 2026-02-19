window.onload = () => {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  gsap.set('#scrollDist', {
    width: '100%',
    height: '400%',
  });

  gsap.set('#app, #imgGroup', { 
    opacity: 1, 
    position: 'fixed', 
    width: '100%', 
    height: '100%', 
    top: 0, 
    left: 0, 
    perspective: 300 
  });

  gsap.set('#app img', {
    position: 'absolute',
    attr: {
      id: (i, t) => {
        initImg(i, t);
        return 'img' + i;
      }
    }
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#scrollDist',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1
    }
  });

  tl.fromTo('#txt1', { scale: 0.6, transformOrigin: '50% 50%' }, { scale: 2.5, ease: 'power1.in' }, 0)
    .to('#txt1 text', { duration: 0.3, opacity: 0, ease: 'power1.in' }, 0)
    .fromTo('.imgBox', { z: -5000 }, { z: 350, stagger: -0.3, ease: 'none' }, 0.3)
    .fromTo('.imgBox img', { scale: 3 }, { scale: 1.15, stagger: -0.3, ease: 'none' }, 0.3)
    .to('.imgBox', { duration: 0, pointerEvents: 'auto', stagger: -0.3 }, 0.5)
    .from('.imgBox img', { duration: 0.3, opacity: 0, stagger: -0.3 }, 0.3)
    .to('.imgBox img', { duration: 0.1, opacity: 0, stagger: -0.3 }, 1.2)
    .to('.imgBox', { duration: 0, pointerEvents: 'none', stagger: -0.3 }, 1.27)
    .add('end')
    .fromTo('#txt2', { scale: 0.1, transformOrigin: '50% 50%', opacity: 0 }, { scale: 0.6, opacity: 1, ease: 'power3' }, 'end-=0.2')
    .set('#btnSeeMore', { display: 'block' }, 'end'); 

  function initImg(i, t) {
    const box = document.createElement('div');
    box.appendChild(t);
    document.getElementById('imgGroup').appendChild(box);
    gsap.set(box, {
      pointerEvents: 'none',
      position: 'absolute',
      attr: { id: 'box' + i, class: 'imgBox' },
      width: t.width,
      height: t.height,
      top: '50%',
      left: '50%',
      x: t.dataset.x,
      y: t.dataset.y,
      xPercent: -50,
      yPercent: -50,
      perspective: 500
    });

    t.onclick = () => showDetail(t);
  }

  function showDetail(t) {
    gsap.timeline()
      .set('#detailTxt', { textContent: t.alt })
      .set('#detailImg', { background: `url(${t.src}) center no-repeat`, backgroundSize: 'cover' })
      .fromTo('#detail', { top: '100%' }, { top: 0, ease: 'expo.inOut' });
  }

  document.getElementById('detail').onclick = () => {
    gsap.to('#detail', { top: '-100%', ease: 'expo.in' });
  };

  window.onmousemove = (e) => {
    gsap.to('#cursor', { x: e.clientX, y: e.clientY, duration: 0.3 });
    gsap.to('.imgBox', {
      xPercent: -e.clientX / innerWidth * 100,
      yPercent: -25 - e.clientY / innerHeight * 50,
      rotateX: 8 - e.clientY / innerHeight * 16,
      rotateY: -8 + e.clientX / innerWidth * 16
    });
  };
};
