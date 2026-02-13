/* Soldiers Nutrition - Interatividade */

document.addEventListener('DOMContentLoaded', function() {

    // Menu mobile
    const menuToggle = document.getElementById('menu-toggle');
    const menuMobile = document.getElementById('menu-mobile');
    const menuClose = document.getElementById('menu-close');
    const overlay = document.getElementById('overlay');

    function openMenu() {
        menuMobile.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        menuMobile.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (menuToggle) menuToggle.addEventListener('click', openMenu);
    if (menuClose) menuClose.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    // Carrinho
    const cartToggle = document.getElementById('cart-toggle');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartClose = document.getElementById('cart-close');
    const cartContinuar = document.getElementById('cart-continuar');
    const cartOverlay = document.getElementById('cart-overlay');

    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartContinuar) cartContinuar.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Seleção de Oferta (apenas 1 ou 2 unidades)
    const OFFERS = {
        1: { price: 39.90, pixPrice: 35.91, installments: 6.65, dePrice: 39.90 },
        2: { price: 64.33, pixPrice: 57.90, installments: 10.72, dePrice: 64.33 }
    };

    function formatMoney(val) {
        return 'R$ ' + val.toFixed(2).replace('.', ',');
    }

    let selectedOffer = 1;

    const offerCards = document.querySelectorAll('.offer-card');
    const offerRadios = document.querySelectorAll('input[name="offer"]');
    const btnComprar = document.getElementById('btn-comprar-direct');
    const pricePixVal = document.getElementById('price-pix-val');
    const priceCurrentVal = document.getElementById('price-current-val');
    const priceDeVal = document.getElementById('price-de-val');
    const priceInstallmentsVal = document.getElementById('price-installments-val');

    function updateUI() {
        const offer = OFFERS[selectedOffer];
        if (!offer) return;

        document.querySelectorAll('.offer-card').forEach(card => {
            card.classList.toggle('selected', parseInt(card.dataset.offer) === selectedOffer);
        });

        if (pricePixVal) pricePixVal.textContent = formatMoney(offer.pixPrice);
        if (priceCurrentVal) priceCurrentVal.textContent = formatMoney(offer.price);
        if (priceDeVal) priceDeVal.textContent = formatMoney(offer.dePrice);
        if (priceInstallmentsVal) priceInstallmentsVal.textContent = 'até 6x de ' + formatMoney(offer.installments) + ' sem juros';

        if (btnComprar) {
            btnComprar.textContent = selectedOffer === 1 ? 'Comprar 1 unidade' : 'Comprar 2 unidades';
        }
    }

    offerCards.forEach(card => {
        card.addEventListener('click', function() {
            const qty = parseInt(this.dataset.offer);
            if (qty === 1 || qty === 2) {
                selectedOffer = qty;
                const radio = this.querySelector('input[name="offer"]');
                if (radio) radio.checked = true;
                updateUI();
            }
        });
    });

    offerRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const qty = parseInt(this.value);
            if (qty === 1 || qty === 2) {
                selectedOffer = qty;
                updateUI();
            }
        });
    });

    const CHECKOUT_URLS = {
        1: 'https://seguro.compresoldiers.online/api/public/shopify?product=2653969976865&store=26539',
        2: 'https://seguro.compresoldiers.online/api/public/shopify?product=2653936771494&store=26539'
    };

    if (btnComprar) {
        btnComprar.addEventListener('click', function(e) {
            e.preventDefault();
            if (selectedOffer !== 1 && selectedOffer !== 2) return;
            window.location.href = CHECKOUT_URLS[selectedOffer];
        });
    }

    updateUI();

    // Newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Obrigado por se inscrever! Utilize o cupom: PROMOSOLDIERS');
        });
    }

    // Voltar ao topo
    const btnTopo = document.getElementById('btn-topo');
    window.addEventListener('scroll', function() {
        if (btnTopo) {
            btnTopo.classList.toggle('visible', window.scrollY > 400);
        }
    });
    if (btnTopo) {
        btnTopo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // Cronômetro de oferta (15 min após resgatar cupom, persiste no refresh)
    const OFFER_STORAGE_KEY = 'offerTimerStart';
    const OFFER_DURATION_MS = 15 * 60 * 1000;
    const offerTimerEl = document.getElementById('offer-timer');
    let offerTimerInterval = null;

    function getOfferStartTime() {
        try {
            var t = localStorage.getItem(OFFER_STORAGE_KEY);
            return t ? parseInt(t, 10) : null;
        } catch (e) {
            return null;
        }
    }

    function setOfferStartTime() {
        try {
            localStorage.setItem(OFFER_STORAGE_KEY, String(Date.now()));
        } catch (e) {}
    }

    function showOfferTimer() {
        if (!offerTimerEl) return;
        offerTimerEl.classList.remove('is-hidden');
        offerTimerEl.classList.remove('offer-timer--expired');
        offerTimerEl.innerHTML = 'Oferta acaba em <span id="offerCountdown">15:00</span>';
    }

    function updateOfferCountdown() {
        if (!offerTimerEl) return;
        var countdownSpan = document.getElementById('offerCountdown');
        var start = getOfferStartTime();
        if (!start) {
            offerTimerEl.classList.add('is-hidden');
            if (offerTimerInterval) {
                clearInterval(offerTimerInterval);
                offerTimerInterval = null;
            }
            return;
        }
        var end = start + OFFER_DURATION_MS;
        var now = Date.now();
        if (now >= end) {
            offerTimerEl.textContent = 'Oferta encerrada';
            offerTimerEl.classList.add('offer-timer--expired');
            if (offerTimerInterval) {
                clearInterval(offerTimerInterval);
                offerTimerInterval = null;
            }
            return;
        }
        var remainingSec = Math.ceil((end - now) / 1000);
        var mm = Math.floor(remainingSec / 60);
        var ss = remainingSec % 60;
        var pad = function(n) { return n < 10 ? '0' + n : String(n); };
        if (countdownSpan) countdownSpan.textContent = pad(mm) + ':' + pad(ss);
    }

    function startOfferTimer() {
        setOfferStartTime();
        showOfferTimer();
        updateOfferCountdown();
        if (offerTimerInterval) clearInterval(offerTimerInterval);
        offerTimerInterval = setInterval(updateOfferCountdown, 1000);
    }

    (function initOfferTimer() {
        var start = getOfferStartTime();
        if (!start) return;
        var end = start + OFFER_DURATION_MS;
        if (Date.now() >= end) {
            if (offerTimerEl) {
                offerTimerEl.classList.remove('is-hidden');
                offerTimerEl.textContent = 'Oferta encerrada';
                offerTimerEl.classList.add('offer-timer--expired');
            }
            return;
        }
        showOfferTimer();
        updateOfferCountdown();
        offerTimerInterval = setInterval(updateOfferCountdown, 1000);
    })();

    // Popup cupom (uma vez por usuário, 3s após carregar)
    const COUPON_STORAGE_KEY = 'soldiers_coupon_seen';
    const couponOverlay = document.getElementById('coupon-popup-overlay');
    const couponPopup = document.getElementById('coupon-popup');
    const couponInitial = document.getElementById('coupon-popup-initial');
    const couponReveal = document.getElementById('coupon-popup-reveal');
    const btnResgatar = document.getElementById('coupon-btn-resgatar');
    const btnContinuar = document.getElementById('coupon-btn-continuar');
    const btnCopiar = document.getElementById('coupon-btn-copiar');
    const btnCouponClose = document.getElementById('coupon-popup-close');
    const couponCodeEl = document.getElementById('coupon-code');

    function couponAlreadySeen() {
        try {
            return localStorage.getItem(COUPON_STORAGE_KEY) === '1';
        } catch (e) {
            return false;
        }
    }

    function couponMarkSeen() {
        try {
            localStorage.setItem(COUPON_STORAGE_KEY, '1');
        } catch (e) {}
    }

    function openCouponPopup() {
        if (!couponOverlay || couponAlreadySeen()) return;
        couponOverlay.classList.add('is-visible');
        couponOverlay.setAttribute('aria-hidden', 'false');
        if (couponPopup) couponPopup.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeCouponPopup() {
        if (!couponOverlay) return;
        couponOverlay.classList.remove('is-visible');
        couponOverlay.setAttribute('aria-hidden', 'true');
        if (couponPopup) couponPopup.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function showCouponReveal() {
        if (couponInitial) couponInitial.hidden = true;
        if (couponReveal) {
            couponReveal.hidden = false;
            couponReveal.removeAttribute('hidden');
        }
        couponMarkSeen();
    }

    if (!couponAlreadySeen()) {
        setTimeout(openCouponPopup, 3000);
    }

    if (couponOverlay) {
        couponOverlay.addEventListener('click', function(e) {
            if (e.target === couponOverlay) {
                couponMarkSeen();
                closeCouponPopup();
            }
        });
    }

    if (couponPopup) {
        couponPopup.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    if (btnResgatar) {
        btnResgatar.addEventListener('click', function() {
            showCouponReveal();
            startOfferTimer();
            /* Popup permanece aberto para o usuário copiar o cupom; fecha pelo X quando quiser */
        });
    }

    if (btnContinuar) {
        btnContinuar.addEventListener('click', function() {
            couponMarkSeen();
            closeCouponPopup();
        });
    }

    if (btnCouponClose) {
        btnCouponClose.addEventListener('click', function() {
            couponMarkSeen();
            closeCouponPopup();
        });
    }

    if (btnCopiar && couponCodeEl) {
        btnCopiar.addEventListener('click', function() {
            const code = couponCodeEl.textContent.trim();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code).then(function() {
                    var oldText = btnCopiar.textContent;
                    btnCopiar.textContent = 'Copiado!';
                    setTimeout(function() {
                        btnCopiar.textContent = oldText;
                    }, 2000);
                }).catch(function() {
                    fallbackCopy(code);
                });
            } else {
                fallbackCopy(code);
            }
        });
    }

    function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            btnCopiar.textContent = 'Copiado!';
            setTimeout(function() {
                btnCopiar.textContent = 'Copiar cupom';
            }, 2000);
        } catch (err) {}
        document.body.removeChild(ta);
    }

});
