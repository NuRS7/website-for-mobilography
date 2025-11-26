        lucide.createIcons({ attrs: { 'stroke-width': 1.5 } });

        const tabSignIn = document.getElementById('tabSignIn');
        const tabSignUp = document.getElementById('tabSignUp');
        const tabSlider = document.getElementById('tabSlider');
        const formsTrack = document.getElementById('formsTrack');
        const inlineSignIn = document.getElementById('inlineSignIn');
        
        const termsCheck = document.getElementById('termsCheck');
        const termsCheckIcon = document.getElementById('termsCheckIcon');
        
        const rememberToggle = document.getElementById('rememberToggle');
        const rememberKnob = document.getElementById('rememberKnob');

        let isRemembered = false;
        let isTermsAccepted = false;

        function setMode(isSignIn) {
            if (isSignIn) {
                formsTrack.style.transform = 'translateX(0%)';
                tabSlider.style.left = '4px';
                tabSignIn.classList.add('text-neutral-50');
                tabSignIn.classList.remove('text-neutral-500');
                tabSignUp.classList.remove('text-neutral-50');
                tabSignUp.classList.add('text-neutral-500');
            } else {
                formsTrack.style.transform = 'translateX(-50%)';
                tabSlider.style.left = 'calc(50% + 2px)';
                
                tabSignUp.classList.add('text-neutral-50');
                tabSignUp.classList.remove('text-neutral-500');
                tabSignIn.classList.remove('text-neutral-50');
                tabSignIn.classList.add('text-neutral-500');
            }
        }

        tabSignIn.addEventListener('click', () => setMode(true));
        tabSignUp.addEventListener('click', () => setMode(false));
        if(inlineSignIn) inlineSignIn.addEventListener('click', () => setMode(true));

        termsCheck.addEventListener('click', () => {
            isTermsAccepted = !isTermsAccepted;
            if (isTermsAccepted) {
                termsCheckIcon.classList.remove('opacity-0', 'scale-50');
                termsCheck.classList.add('bg-neutral-800', 'border-neutral-600');
                termsCheck.classList.remove('bg-neutral-950/50');
            } else {
                termsCheckIcon.classList.add('opacity-0', 'scale-50');
                termsCheck.classList.remove('bg-neutral-800', 'border-neutral-600');
                termsCheck.classList.add('bg-neutral-950/50');
            }
        });

        rememberToggle.parentNode.addEventListener('click', (e) => {
            e.preventDefault();
            isRemembered = !isRemembered;
            if (isRemembered) {
                rememberKnob.style.transform = 'translateX(1.15rem)';
                rememberKnob.classList.remove('bg-neutral-400');
                rememberKnob.classList.add('bg-white');
                rememberToggle.classList.add('bg-neutral-600');
                rememberToggle.classList.remove('bg-neutral-800');
            } else {
                rememberKnob.style.transform = 'translateX(0.25rem)';
                rememberKnob.classList.add('bg-neutral-400');
                rememberKnob.classList.remove('bg-white');
                rememberToggle.classList.remove('bg-neutral-600');
                rememberToggle.classList.add('bg-neutral-800');
            }
        });
