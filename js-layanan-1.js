(function() {
      const tabs = document.querySelectorAll('.filter-tab');
      const secFacilities = document.getElementById('section-facilities');
      const secCatering = document.getElementById('section-catering');
      const secFlow = document.getElementById('section-flow');

      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => {
            t.classList.remove('bg-primary-container', 'text-surface', 'shadow-[0_2px_8px_-1px_rgba(83,97,36,0.25)]');
            t.classList.add('bg-surface-container', 'text-on-surface-variant');
          });
          tab.classList.remove('bg-surface-container', 'text-on-surface-variant');
          tab.classList.add('bg-primary-container', 'text-surface', 'shadow-[0_2px_8px_-1px_rgba(83,97,36,0.25)]');

          const target = tab.dataset.target;
          if (target === 'facilities' && secFacilities) {
            secFacilities.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else if (target === 'catering' && secCatering) {
            secCatering.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else if (target === 'flow' && secFlow) {
            secFlow.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else if (target === 'all') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });
    })();
