(() => {
  'use strict';

  const PLANS = {
    starter: { name: 'Starter', monthly: 24, annual: 19, maxBranches: 1, maxTitles: 1500 },
    growth: { name: 'Growth', monthly: 59, annual: 47, maxBranches: 5, maxTitles: 8000 },
    pro: { name: 'Pro', monthly: 129, annual: 103, maxBranches: 12, maxTitles: 20000 },
  };
  const PLAN_ORDER = ['starter', 'growth', 'pro'];
  const ADDONS = { edi: 35, returns: 25, preorder: 19 };
  const ANNUAL_DISCOUNT = 0.2;

  const gbp = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  });
  const number = new Intl.NumberFormat('en-GB');

  const form = document.getElementById('estimator-form');
  if (!form) return;

  const branchesInput = document.getElementById('branches');
  const titlesInput = document.getElementById('titles');
  const branchesOut = document.getElementById('branches-out');
  const titlesOut = document.getElementById('titles-out');
  const suggestedBadge = document.getElementById('suggested-badge');
  const totalAmount = document.getElementById('total-amount');
  const totalNote = document.getElementById('total-note');
  const baseLabel = document.getElementById('base-label');
  const baseAmount = document.getElementById('base-amount');
  const addonAmount = document.getElementById('addon-amount');
  const savingRow = document.getElementById('saving-row');
  const savingAmount = document.getElementById('saving-amount');
  const planCards = [...document.querySelectorAll('.plan[data-plan]')];

  const dialog = document.getElementById('trial-dialog');
  const trialPlan = document.getElementById('trial-plan');
  const trialLead = document.getElementById('trial-lead');
  const trialFactPlan = document.getElementById('trial-fact-plan');
  const trialFactBilling = document.getElementById('trial-fact-billing');
  const trialFactTotal = document.getElementById('trial-fact-total');
  const trialFit = document.getElementById('trial-fit');
  const headerTrial = document.getElementById('header-trial');

  function readState() {
    const billingField = form.querySelector('input[name="billing"]:checked');
    const addons = [...form.querySelectorAll('input[name="addon"]:checked')].map((input) => input.value);
    return {
      branches: Number(branchesInput.value),
      titles: Number(titlesInput.value),
      billing: billingField ? billingField.value : 'monthly',
      addons,
    };
  }

  function recommendPlan(branches, titles) {
    for (const id of PLAN_ORDER) {
      const plan = PLANS[id];
      if (branches <= plan.maxBranches && titles <= plan.maxTitles) return id;
    }
    return 'pro';
  }

  function quote(planId, billing, addonIds) {
    const plan = PLANS[planId];
    const addonMonthly = addonIds.reduce((sum, id) => sum + (ADDONS[id] ?? 0), 0);
    const monthlySubtotal = plan.monthly + addonMonthly;
    const annualMonthly = Math.round(monthlySubtotal * (1 - ANNUAL_DISCOUNT));
    const isAnnual = billing === 'annual';
    return {
      plan,
      addonMonthly,
      displayMonthly: isAnnual ? annualMonthly : monthlySubtotal,
      saving: monthlySubtotal - annualMonthly,
      annualTotal: annualMonthly * 12,
      isAnnual,
    };
  }

  function plural(count, singular, pluralForm) {
    return count === 1 ? singular : pluralForm;
  }

  function render() {
    const state = readState();
    const suggestedId = recommendPlan(state.branches, state.titles);
    const suggested = PLANS[suggestedId];

    branchesOut.textContent = String(state.branches);
    titlesOut.textContent = number.format(state.titles);
    suggestedBadge.textContent = `${suggested.name} suggested`;

    const current = quote(suggestedId, state.billing, state.addons);
    totalAmount.textContent = gbp.format(current.displayMonthly);
    totalNote.textContent = current.isAnnual
      ? `${suggested.name} plan · billed annually at ${gbp.format(current.annualTotal)}`
      : `${suggested.name} plan · billed monthly`;
    baseLabel.textContent = `${suggested.name} base plan`;
    baseAmount.textContent = gbp.format(suggested.monthly);
    addonAmount.textContent = gbp.format(current.addonMonthly);
    savingRow.hidden = !current.isAnnual;
    savingAmount.textContent = `−${gbp.format(current.saving)}`;

    for (const card of planCards) {
      const planId = card.dataset.plan;
      const plan = PLANS[planId];
      if (!plan) continue;
      const isSuggested = planId === suggestedId;
      card.classList.toggle('is-suggested', isSuggested);
      const tag = card.querySelector('[data-suggested-tag]');
      if (tag) tag.hidden = !isSuggested;
      const priceEl = card.querySelector('[data-plan-price]');
      if (priceEl) priceEl.textContent = gbp.format(current.isAnnual ? plan.annual : plan.monthly);
      const billingEl = card.querySelector('[data-plan-billing]');
      if (billingEl) {
        billingEl.textContent = current.isAnnual
          ? `Billed annually at ${gbp.format(plan.annual * 12)}`
          : 'Billed monthly';
      }
    }
  }

  function openTrial(planId) {
    if (!dialog) return;
    const state = readState();
    const suggestedId = recommendPlan(state.branches, state.titles);
    const resolvedId = PLANS[planId] ? planId : suggestedId;
    const plan = PLANS[resolvedId];
    const current = quote(resolvedId, state.billing, state.addons);

    const branchLabel = `${state.branches} ${plural(state.branches, 'branch', 'branches')}`;
    const titleLabel = `${number.format(state.titles)} active titles`;
    const billingLabel = current.isAnnual
      ? `Annual (−20%), billed at ${gbp.format(current.annualTotal)}`
      : 'Monthly';
    const totalLabel = current.isAnnual
      ? `${gbp.format(current.displayMonthly)}/mo · ${gbp.format(current.annualTotal)}/yr`
      : `${gbp.format(current.displayMonthly)}/mo`;

    trialPlan.textContent = plan.name;
    trialLead.textContent = `Your estimate for ${branchLabel} and ${titleLabel} comes to ${gbp.format(
      current.displayMonthly,
    )} per month, ${
      current.isAnnual ? `billed annually at ${gbp.format(current.annualTotal)}` : 'billed monthly'
    }.`;
    trialFactPlan.textContent = plan.name;
    trialFactBilling.textContent = billingLabel;
    trialFactTotal.textContent = totalLabel;

    const fits = state.branches <= plan.maxBranches && state.titles <= plan.maxTitles;
    if (fits) {
      trialFit.hidden = true;
      trialFit.textContent = '';
    } else {
      const fitPlan = PLANS[suggestedId];
      trialFit.hidden = false;
      trialFit.textContent = `${plan.name} covers up to ${plan.maxBranches} ${plural(
        plan.maxBranches,
        'branch',
        'branches',
      )} and ${number.format(plan.maxTitles)} active titles. Your current estimate fits ${fitPlan.name}.`;
    }

    document.documentElement.classList.add('dialog-open');
    dialog.showModal();
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);

  if (headerTrial) {
    headerTrial.addEventListener('click', () => openTrial());
  }
  for (const button of document.querySelectorAll('[data-trial]')) {
    button.addEventListener('click', () => openTrial(button.dataset.trial));
  }

  if (dialog) {
    const closeTrial = () => {
      document.documentElement.classList.remove('dialog-open');
      if (dialog.open) dialog.close();
    };

    for (const closer of dialog.querySelectorAll('[data-close-trial]')) {
      closer.addEventListener('click', closeTrial);
    }
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeTrial();
    });
    dialog.addEventListener('cancel', () => {
      document.documentElement.classList.remove('dialog-open');
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('dialog-open');
    });
  }

  render();
})();
