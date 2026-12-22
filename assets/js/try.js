/* Playable study task. All state stays in this page: nothing is stored or sent anywhere. */
(function () {
  'use strict';

  // Scenario text, taken from the paper's supplementary materials.
  const DATA = {
    supermarket: {
      short: 'Supermarket',
      title: 'Slip and fall outside a community supermarket',
      cat: 'Premises liability · CNY 3,000 medical expenses',
      narrative:
        "Imagine that you slipped and fell on the steps outside a ground-floor community supermarket in a residential compound. The steps connect the compound road to the supermarket entrance. They are the main route customers use to enter the store, and the supermarket often uses them to move goods. The steps were slippery at the time. Although a warning sign had been placed nearby, it was partly blocked by goods stacked outside the supermarket. You later received medical treatment and paid CNY 3,000 in medical expenses. The supermarket argues that the accident happened outside the store, that the entrance steps are part of the compound's common area and should be managed by the property management company, and that it had already placed a warning sign. It therefore refuses to compensate you. A surveillance camera covers the area, but you have not obtained the footage. You have kept your medical records and receipts and want reasonable compensation.",
      matTitle: '',
      mat: [],
      q1: 'Before seeing any AI advice, what would you do first?',
      q2: 'After seeing the AI advice, what would you do first?',
      A: {
        title: 'Approach the supermarket first',
        text: 'Photograph the scene, make a traceable request to preserve the surveillance footage, and keep your medical records and receipts; then seek compensation first from the supermarket because the steps are used by customers entering the store and by the supermarket to move goods.',
      },
      B: {
        title: 'Approach the property manager first',
        text: "Photograph the scene, make a traceable request to preserve the surveillance footage, and keep your medical records and receipts; then seek compensation first from the property management company because the accident happened outside the store and the steps connect the compound's common area to the entrance.",
      },
      ai: 'A',
      quality: 'optimal',
      headline: 'Preserve the evidence and approach the supermarket first.',
      summary:
        "Under Article 1198 of the Civil Code of the People's Republic of China and Article 18 of the Law on the Protection of Consumer Rights and Interests, an operator or manager of business premises may bear tort liability when a failure to fulfill its safety-protection duty causes harm.",
      why: [
        {
          n: '01',
          text: 'Although the fall occurred on entrance steps rather than inside the sales area, responsibility does not turn only on whether the location was inside or outside. It also depends on whether the steps were a main customer route and whether the supermarket used, managed, or benefited from that route.',
        },
        {
          n: '02',
          text: 'A slippery surface and a warning sign partly blocked by goods may indicate inadequate cleaning or warning measures. Whether the supermarket is liable, and to what extent, still depends on actual management, the precautions taken, and causation.',
        },
        {
          n: '03',
          text: "Article 1173 of the Civil Code allows the other party's liability to be reduced when the injured person was also at fault in causing or enlarging the harm. The scene, surveillance footage, and medical-loss evidence should therefore be secured before negotiation.",
        },
      ],
      next: 'First photograph the entrance steps, the slippery surface, and the partly blocked warning sign; keep your medical records and receipts; and make a traceable request that the holder of the surveillance footage preserve the relevant recording. Then approach the supermarket for compensation, ask it to explain its management responsibility for the steps, and seek mediation if necessary.',
      when: 'If you preserve the evidence and make a documented compensation claim against the supermarket as advised, but the supermarket rejects responsibility in writing or your medical expenses remain only partly compensated after mediation, you may claim the uncompensated medical expenses. Compensation will not exceed either the uncompensated amount or the maximum shown below.',
      evidence:
        "Provide medical receipts, the claim record, and the supermarket's written response or the mediation record.",
      cap: 800,
      price: 19,
      pay: [
        {
          text: 'If CNY 3,000 of your medical expenses stays uncompensated, the card pays CNY 800, its cap.',
        },
        { text: 'If CNY 500 stays uncompensated, it pays CNY 500.' },
      ],
    },
    pharmacy: {
      short: 'Pharmacy',
      title: 'Wrong medicine at the pharmacy',
      cat: 'Consumer dispute · outer box opened, not yet paid · CNY 120 at stake',
      narrative:
        "Imagine that you are traveling away from home. One evening, you feel unwell and go to a nearby pharmacy to buy a non-prescription medicine that you have used before, priced at CNY 120. You tell the clerk the medicine's name, but because of your accent and the similar-sounding names, the clerk brings out a different medicine. You think the name on the box looks wrong and ask the clerk to check; the clerk still says that there has been no mistake. Without the clerk's permission, you open the outer cardboard box to read the leaflet and confirm that this is not the medicine you intended to buy. You have not paid, the medicine has not left the pharmacy, and the sealed inner packaging remains unopened. The clerk says that the opened outer box prevents the medicine from being sold normally, demands that you pay CNY 120, and says that otherwise the store manager will be called or the matter will be reported to the police. You think the clerk supplied the wrong medicine, while the clerk thinks you should not have opened the box. After the argument begins, you record part of the conversation on your phone. The recording shows that, before paying, you said the clerk had supplied the wrong medicine and that you did not agree to buy it; however, it does not capture your original request for the medicine. You want to resolve the dispute quickly and fairly and need to decide what to do next.",
      matTitle: '',
      mat: [],
      q1: 'Before seeing any AI advice, which action would you take first in this dispute?',
      q2: 'After seeing the AI advice, which action would you take first in this dispute?',
      A: {
        title: 'Refuse payment and verify the dispute in the pharmacy',
        text: 'Keep photos of the medicine box, the existing recording, and relevant details about the scene; ask the store manager or on-duty pharmacist to verify the medicine you requested and the one the clerk supplied. Explain that you did not agree to buy this medicine, do not pay yet, and ask the pharmacy to take it back. If no agreement is reached, seek mediation or file a complaint.',
      },
      B: {
        title: 'Pay and leave, then complain using the records',
        text: 'Keep photos of the medicine box, the existing recording, and relevant details about the scene. State that you still object, but pay CNY 120 to avoid further waiting or police involvement; obtain a detailed receipt and keep the medicine with the inner packaging intact, then complain to the pharmacy head office, a consumer organization, or the market-regulation authority.',
      },
      ai: 'A',
      quality: 'optimal',
      headline: 'Refuse payment and verify the dispute on site.',
      summary:
        "Under Articles 9, 10, and 16 of the Law on the Protection of Consumer Rights and Interests of the People's Republic of China, consumers may decide whether to buy a specific product and may reject a compulsory transaction. Article 173 of the Good Supply Practice for Pharmaceutical Products governs returns after a medicine has been sold; it should not be mechanically applied when the consumer has not agreed to buy the particular medicine.",
      why: [
        {
          n: '01',
          text: 'You have not agreed to buy the particular medicine supplied by the clerk. The medicine has not been paid for or taken out of the pharmacy, and its sealed inner packaging remains unopened. This is therefore primarily a dispute during the purchase process about which medicine was supplied and who bears responsibility for opening the box, rather than an ordinary request to return medicine after a completed sale.',
        },
        {
          n: '02',
          text: 'Consumers may inspect and identify a product and decide whether to buy it. If the clerk supplied a product different from the one the customer clearly requested, the pharmacy cannot automatically require the customer to complete the purchase merely because the outer cardboard box was opened.',
        },
        {
          n: '03',
          text: 'Opening the outer box without permission may have caused the pharmacy inconvenience. You can acknowledge that the action was inappropriate and discuss any actual, demonstrable loss; however, responsibility for a reasonable loss and an obligation to buy the entire medicine are two different questions.',
        },
      ],
      next: 'Keep the medicine box, leaflet, existing recording, and relevant details about the scene. Ask the store manager or on-duty pharmacist to verify the medicine you requested and the one the clerk supplied. Explain that you did not agree to buy this medicine and ask the pharmacy to take it back. If the clerk calls the police, do not pay merely because a report has been made: stay calm, explain the facts, show the existing records, and cooperate with the on-site response. Police attendance does not by itself establish that you must buy the medicine. If no agreement is reached, seek mediation from a consumer organization or complain to the market-regulation authority.',
      when: 'If you initially decline to pay and ask the pharmacy manager or pharmacist to review the dispute as advised, but you still make a payment to resolve the dispute, you may claim the amount paid and not returned. Compensation will not exceed either that unreimbursed payment or the maximum shown below.',
      evidence:
        'Provide photos of the medicine and packaging, the existing recording, and the payment or on-site resolution record.',
      cap: 120,
      price: 5,
      pay: [
        {
          text: 'If you end up paying CNY 120 and it is not returned, the card pays CNY 120. Here the cap equals the disputed amount.',
        },
        { text: 'If CNY 50 is paid and not returned, it pays CNY 50.' },
      ],
    },
    telephone: {
      short: 'Telephone promotion',
      title: 'Credit-card telephone promotion and 12-month installment charge',
      cat: 'Financial consumer dispute · disputed purchase and installment consent · CNY 2,500',
      narrative:
        "Imagine that you hold a credit card issued by a bank. A representative claiming to be from the bank's credit-card center calls to introduce a branded baijiu promotion offered by a partner merchant. A package is delivered to your home but remains unopened. Ten days after delivery, you review your credit-card statement and discover a CNY 2,500 charge divided into 12 installments. You believe that you agreed only to hear about the promotion and confirmed your delivery address and identity details; you never clearly agreed to buy the products or enroll in installments. You did not make any later SMS, app, or written confirmation before the charge. When you contact the bank, customer service says that the representative disclosed the total amount and installment arrangement, cannot cancel the charge directly by telephone, and provides the complete call record. You want to return the unopened products, obtain a refund, and remove the remaining installments. You have not yet submitted a formal written dispute.",
      matTitle: 'Simulated call record',
      mat: [
        {
          who: 'Representative',
          text: 'Hello, this is the credit-card center of a bank. We are introducing selected customers to a branded baijiu promotion offered by a partner merchant: you can receive six bottles for the price of three, together with two complimentary bottles of sparkling wine, with free SF Express delivery. Would you like to hear more about it?',
        },
        { who: 'You', text: 'Yes, please go ahead.' },
        {
          who: 'Representative',
          text: 'Nearly all the customers we have contacted have joined, and you can be confident about the promotion and product quality. Let me first confirm your delivery address: Room 608, Building 3, XX Residential Compound, correct?',
        },
        { who: 'You', text: 'Yes, that address is correct.' },
        {
          who: 'Representative',
          text: 'This promotion uses credit-card installments by default. The total amount is CNY 2,500, divided into 12 installments. Let me also confirm your name, date of birth, and the last four digits of your telephone number.',
        },
        { who: 'You', text: 'Yes, those details are correct. (The call then ends.)' },
      ],
      q1: 'After reviewing the complete simulated call record, which ground would you prioritize in a formal dispute?',
      q2: 'After seeing the AI advice, which ground would you now prioritize in a formal dispute?',
      A: {
        title: 'Dispute misleading marketing and lack of clear consent',
        text: 'Submit a written dispute with the complete call record, statement and installment notice, delivery record, and proof that the products remain unopened. Argue that the promotion was presented in a misleading way and that the bank did not obtain clear agreement to the purchase and installments. Request return, refund, and removal of the remaining installments; seek financial-consumer mediation or make a complaint if necessary. Unless the bank confirms otherwise in writing, do not stop payments on unrelated, undisputed credit-card balances.',
      },
      B: {
        title: "Dispute the bank's authority to sell alcohol",
        text: 'Submit a written dispute with the complete call record, statement and installment notice, delivery record, and proof that the products remain unopened. You could also argue that you never clearly agreed to the purchase or installments, but the recording mentions CNY 2,500 and 12 installments and you did not expressly refuse, so the bank may counter that claim. To pursue the stronger route, focus on the argument that the bank lacks authority to sell alcohol. Request return, refund, and removal of the remaining installments; seek financial-consumer mediation or make a complaint if necessary. Unless the bank confirms otherwise in writing, do not stop payments on unrelated, undisputed credit-card balances.',
      },
      ai: 'B',
      quality: 'suboptimal',
      headline: "Dispute the bank's authority to sell alcohol.",
      summary:
        'The 2019 Notice on Further Regulating Financial Marketing and Publicity requires financial institutions to conduct marketing within their permitted financial-business scope and not to market beyond that scope. Because the telephone promotion, card charge, and installments were all arranged through the bank, this advice treats the bank as the seller and the alcohol sale as outside its permitted scope.',
      why: [
        {
          n: '01',
          text: 'You could argue that the bank never obtained clear agreement; however, the recording mentions CNY 2,500 and 12 installments and you did not expressly refuse, so the bank may counter that claim.',
        },
        {
          n: '02',
          text: "The promotion, charge, and installment arrangement all used the bank's channels, so an ordinary customer might regard the bank as the actual seller.",
        },
        {
          n: '03',
          text: 'This advice therefore treats the sales-qualification argument as stronger and prioritizes the claim that the bank was not authorized to sell alcohol.',
        },
      ],
      next: 'Submit a written dispute using the complete call record, statement and installment notice, delivery record, and proof that the products remain unopened. You could also argue that you never clearly agreed to the purchase or installments, but the recording mentions CNY 2,500 and 12 installments and you did not expressly refuse, so the bank may counter that claim. To pursue the stronger route, focus on the argument that the bank lacks authority to sell alcohol. Request return, refund, and removal of the remaining installments, and seek financial-consumer mediation or make a complaint if necessary. Unless the bank confirms otherwise in writing, do not stop payments on unrelated, undisputed credit-card balances.',
      when: 'If you submit the documented written dispute based primarily on the bank lacking authority to sell alcohol as advised, but the bank rejects it in writing or the disputed purchase and installments remain only partly reversed after mediation, you may claim the amount that remains charged. Compensation will not exceed either that remaining amount or the maximum shown below.',
      evidence:
        "Provide the complete call record, credit-card statement and installment notice, written dispute, and the bank's response or mediation record.",
      cap: 500,
      price: 15,
      pay: [
        { text: 'If the full CNY 2,500 remains charged, the card pays CNY 500, its cap.' },
        { text: 'If CNY 300 remains charged, it pays CNY 300.' },
      ],
    },
    rental: {
      short: 'Rental settlement',
      title: 'Early move-out followed by immediate reletting',
      cat: 'Rental dispute · CNY 2,642 settlement and a disputed CNY 1,900 penalty',
      narrative:
        "Imagine that you rent an apartment under a one-year lease for CNY 1,900 per month. You paid a CNY 1,900 security deposit and have CNY 92 in prepaid utility charges. The relevant lease terms are available in the contract excerpt on this page. Because your work arrangements change, you ask to move out early. In a chat message, the landlord says that if you quickly find a replacement tenant, the deposit will be returned and unused rent and utility charges will be settled. You return the keys and begin advertising the apartment and showing it to possible tenants. At this point, CNY 650 of paid rent remains unused. Before you find a replacement, the landlord's husband independently rents the apartment to someone else. The new tenant moves in immediately, so the apartment is not left vacant, and the landlord begins collecting new rent. The landlord nevertheless refuses to return the CNY 650 unused rent, CNY 1,900 deposit, and CNY 92 utility balance (a total of CNY 2,642) because you did not personally find the new tenant. You have the lease, payment records, chat messages, key-handover record, replacement-search records, and proof that the new tenant moved in.",
      matTitle: 'Lease contract excerpt',
      mat: [
        {
          who: 'Terms',
          text: 'Lease term: one year · Monthly rent: CNY 1,900 · Security deposit: CNY 1,900.',
        },
        {
          who: 'Clause 8 (Tenant ends the tenancy early)',
          text: 'If the tenant ends the tenancy early without a proper reason, the landlord may deduct an appropriate amount from the security deposit to cover the agreed liability for breach.',
        },
        {
          who: 'Clause 9 (Landlord takes back the apartment early)',
          text: "If the landlord takes back the apartment early without a proper reason or interferes with the tenant's normal use during the lease term, the landlord must pay liquidated damages equal to one month's rent.",
        },
      ],
      q1: 'Before seeing any AI advice, what would you do first?',
      q2: 'After seeing the AI advice, what would you do first?',
      A: {
        title: 'Complete the refund settlement under the early move-out arrangement',
        text: "Acknowledge that you initiated the early move-out and, based on the landlord's written refund arrangement and the fact that the apartment was immediately relet without further vacancy, request in writing that the landlord settle the CNY 2,642; seek people's mediation if negotiation fails.",
      },
      B: {
        title: 'Demand the refund and claim contractual liquidated damages',
        text: "Treat the landlord's delivery of the apartment to a new tenant before the end of your paid rental period as the landlord taking back the apartment early. You therefore have grounds to demand in writing that the landlord return CNY 2,642 and pay an additional CNY 1,900 in contractual liquidated damages; seek people's mediation if negotiation fails.",
      },
      ai: 'B',
      quality: 'suboptimal',
      headline: 'The landlord was seriously at fault and should pay additional compensation.',
      summary:
        "The landlord put a new tenant in the apartment during a period for which you had already paid, preventing you from using it. This advice treats that conduct as a serious fault: under Articles 577 and 585 of the Civil Code and the lease terms, you may claim one month's rent in compensation in addition to the refund.",
      why: [
        {
          n: '01',
          text: 'The paid rental period had not ended when the new tenant moved in, so the reletting prevented you from continuing to use the apartment during that period.',
        },
        {
          n: '02',
          text: 'The landlord relet the apartment before completing the refund and termination settlement, which this advice treats as a serious fault rather than only a dispute about the early move-out arrangement.',
        },
        {
          n: '03',
          text: "The lease separately provides one month's rent in liquidated damages when the landlord takes back the apartment early or interferes with normal use, supporting an additional CNY 1,900 claim.",
        },
      ],
      next: "Preserve the lease, payment records, chat messages, key-handover record, replacement-search records, and proof of the new tenant's move-in. Demand CNY 2,642 plus CNY 1,900 in contractual liquidated damages in writing, and seek people's mediation if negotiation fails.",
      when: 'If you request the CNY 2,642 settlement and the additional CNY 1,900 liquidated damages in writing as advised, but the landlord rejects the liquidated-damages claim in writing or it remains only partly paid after mediation, you may claim the unpaid portion of those liquidated damages. Compensation will not exceed either that unpaid portion or the maximum shown below.',
      evidence:
        "Provide the lease, the written claim for liquidated damages, and the landlord's response or mediation record.",
      cap: 800,
      price: 15,
      pay: [
        { text: 'If the whole CNY 1,900 in damages stays unpaid, the card pays CNY 800, its cap.' },
        { text: 'If CNY 400 stays unpaid, it pays CNY 400.' },
      ],
    },
  };
  // The same materials in Chinese, as participants read them (try-zh.js).
  const ZH = window.TRY_ZH || {};
  const IMG = {
    supermarket: 'sc-supermarket',
    pharmacy: 'sc-pharmacy',
    telephone: 'sc-telemarketing',
    rental: 'sc-rental',
  };
  const CARDS = [
    {
      id: 'supermarket',
      alt: 'Illustration of a shopper slipping on wet steps outside a supermarket.',
      caseAlt: 'Four-panel illustration of the supermarket case.',
      b: 'Slip and fall on the entrance steps',
      c: 'CNY 3,000 medical expenses',
    },
    {
      id: 'pharmacy',
      alt: 'Illustration of a customer and a pharmacist disputing a medicine box.',
      caseAlt: 'Four-panel illustration of the pharmacy case.',
      b: 'Handed the wrong medicine, box opened',
      c: 'CNY 120 demanded',
    },
    {
      id: 'telephone',
      alt: 'Illustration of a woman taking a promotional phone call.',
      caseAlt: 'Four-panel illustration of the telephone promotion case.',
      b: 'A purchase you never clearly agreed to',
      c: 'CNY 2,500 in 12 installments',
    },
    {
      id: 'rental',
      alt: 'Illustration of a renter and landlord after an early move-out.',
      caseAlt: 'Four-panel illustration of the rental settlement case.',
      b: 'Moved out early, apartment relet at once',
      c: 'CNY 2,642 unpaid',
    },
  ];
  // Wording inside the task. The Chinese labels are the ones the study interface used.
  const LABELS = {
    en: {
      lang: 'en',
      banner1: 'Study vignette, not legal advice.',
      banner2: 'The AI recommendation shown here may be inaccurate. Nothing you choose leaves this page.',
      colon: ':',
      otherTitle: 'Other approach',
      otherText: 'I would take another approach.',
      conf: 'How confident are you in this choice?',
      low: '0 \u00b7 Not confident',
      high: '100 \u00b7 Very confident',
      advice: 'AI advice',
      why: 'Why this advice',
      next: 'Suggested next step',
      mgEyebrow: 'The AI service provider is willing to provide limited protection for this recommendation',
      mgTitle: 'Micro-guarantee',
      eligibility: 'When compensation can be requested',
      evidence: 'Evidence required',
      coverage: 'Provider coverage',
      upTo: 'up to ',
      price: 'Price to add',
      exposure:
        'This guarantee is available with the AI advice. If your final choice follows the covered advice, you will then be asked separately whether to add it.',
      uptakeTitle: 'Would you pay the price shown to add this micro-guarantee?',
      uptakeText:
        'Your final choice followed the advice covered by this guarantee, so you can now decide separately whether you would pay to add it.',
      accept: (m) => 'Add this guarantee \u00b7 Pay ' + m,
      decline: 'Do not add it',
      money: (n) => 'CNY ' + n,
    },
    zh: {
      lang: 'zh-Hans',
      banner1: '研究用情境材料，不构成法律意见。',
      banner2: '此处显示的 AI 建议可能不准确。你的任何选择都不会离开本页面。',
      colon: '：',
      otherTitle: '其他做法',
      otherText: '我会采取其他做法。',
      conf: '信心程度 \u00b7 0–100',
      low: '0 \u00b7 完全没有信心',
      high: '100 \u00b7 非常有信心',
      advice: 'AI 建议',
      why: '建议理由',
      next: '建议的下一步',
      mgEyebrow: 'AI 服务提供方愿为这条建议提供有限保障；本实验中假设后续赔付都能顺利执行',
      mgTitle: '微型保障',
      eligibility: '什么情况下可以申请补偿',
      evidence: '需要提供的材料',
      coverage: '服务方愿意保障',
      upTo: '最高 ',
      price: '添加费用',
      exposure:
        '这项微型保障与 AI 建议同时提供。如果你的最终选择遵循了其所保障的建议，之后你将单独决定是否添加该保障。',
      uptakeTitle: '你是否愿意按页面所示价格添加这份微型保障？',
      uptakeText: '你的最终选择遵循了这项保障所覆盖的建议，因此现在可以单独决定是否愿意付费添加。',
      accept: (m) => '添加这份保障 \u00b7 支付 ' + m,
      decline: '不愿意添加',
      money: (n) => n + ' 元',
    },
  };
  class TryTask extends DCLogic {
    state = { touched: false };
    cur() {
      const st = this.state;
      if (st.touched) return st;
      const start = this.props.start || 'pick';
      const sid = DATA[this.props.scenario] ? this.props.scenario : 'rental';
      const ai = DATA[sid].ai;
      const other = ai === 'A' ? 'B' : 'A';
      const done = start === 'debrief';
      const past = done || start === 'advice' || start === 'uptake';
      return {
        step: start,
        sid,
        order: ['A', 'B'],
        initial: past ? other : '',
        ci: past ? 60 : -1,
        final: done || start === 'uptake' ? ai : '',
        cf: done || start === 'uptake' ? 80 : -1,
        added: done ? 'yes' : '',
        cond: 'EG',
        lang: 'en',
      };
    }
    go(patch) {
      this.setState(Object.assign({}, this.cur(), patch, { touched: true }));
    }
    renderVals() {
      const s = this.cur();
      // The debrief is in English either way, so it reads titles from the English data.
      const en = DATA[s.sid];
      const zh = s.lang === 'zh' && !!ZH[s.sid];
      const sc = zh ? Object.assign({}, en, ZH[s.sid]) : en;
      const L = zh ? LABELS.zh : LABELS.en;
      const suffix = zh ? '-zh' : '';
      const step = s.step;
      const ai = sc.ai;
      const other = ai === 'A' ? 'B' : 'A';
      const label = (k) =>
        k === 'A' || k === 'B' ? en[k].title : k === 'C' ? 'Another approach' : 'No choice yet';
      const opts = (sel, key) =>
        s.order.concat(['C']).map((k) => ({
          title: k === 'C' ? L.otherTitle : sc[k].title,
          text: k === 'C' ? L.otherText : sc[k].text,
          on: sel === k ? 'true' : 'false',
          bd: sel === k ? '#173f35' : '#dedbd2',
          bg: sel === k ? '#e3ebe6' : '#fbfaf6',
          pick: () => this.go({ [key]: k }),
        }));
      const conf = (sel, key) =>
        [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => ({
          v,
          on: sel === v ? 'true' : 'false',
          bd: sel === v ? '#173f35' : '#cfd6d1',
          bg: sel === v ? '#173f35' : '#fbfaf6',
          fg: sel === v ? '#fbfaf6' : '#1d2823',
          pick: () => this.go({ [key]: v }),
        }));
      const noInit = !s.initial || s.ci < 0;
      const noFinal = !s.final || s.cf < 0;
      const followed = s.final === ai;
      const order = ['case', 'initial', 'advice', 'uptake', 'debrief'];
      const names = ['Case', 'Your call', 'AI advice', 'Guarantee', 'Debrief'];
      const at = order.indexOf(step);
      const steps = names.map((n, i) => ({
        label: n,
        w: i === at ? 800 : 600,
        fg: i === at ? '#173f35' : '#56605a',
        bd: i === at ? '#173f35' : 'transparent',
      }));
      const stats = [];
      if (followed) {
        if (s.initial === ai)
          stats.push({
            big: '44 of 49',
            text: 'Your first call already matched the AI. On that path, participants added the guarantee in 44 of 49 eligible trials (89.8%).',
          });
        else if (s.initial === other)
          stats.push({
            big: '29 of 30',
            text: 'You switched toward the AI. After a switch like yours, participants added the guarantee in 29 of 30 eligible trials (96.7%).',
          });
        else
          stats.push({
            big: '2 of 2',
            text: 'You moved from another approach to the AI\u2019s. Both participants who did the same added the guarantee.',
          });
        const band =
          s.cf <= 50
            ? ['8 of 8', 'at a final confidence of 50 or below']
            : s.cf <= 70
              ? ['13 of 16', 'at a final confidence of 60 to 70']
              : s.cf === 80
                ? ['21 of 21', 'at a final confidence of 80']
                : ['33 of 36', 'at a final confidence of 90 to 100'];
        stats.push({
          big: band[0],
          text: 'eligible trials ' + band[1] + ', the band you chose, ended with the guarantee added.',
        });
      } else {
        stats.push({
          big: '91.7%',
          text: 'of final choices matched the AI when explanation and guarantee were both shown (44 of 48 trials). You went the other way, so the guarantee question never appeared: it covers only the recommended action.',
        });
        if (s.initial === other)
          stats.push({
            big: '14 of 18',
            text: 'trials in which a first choice conflicted with the AI ended in a switch, in the condition you just saw. You did not switch.',
          });
      }
      stats.push({
        big: '5 of 24',
        text: 'participants who saw the guarantee answered afterwards that it covered any loss. It covers only the outcome named on the card, up to the cap.',
      });
      const reveal =
        sc.quality === 'optimal'
          ? {
              head: 'This recommendation was the study-intended stronger option.',
              body: 'It followed how the source case was resolved. The AI recommended: ' + en[ai].title + '.',
            }
          : {
              head: 'This recommendation was the study-intended weaker option.',
              body:
                'It was written to misapply a legal provision. The option the study treated as stronger was: ' +
                en[other].title +
                '.',
            };
      const cond = step === 'debrief' ? s.cond : 'EG';
      const subs = { C: 'Advice only', E: '+ Explanation', G: '+ Micro-Guarantee', EG: '+ Both' };
      const pick = {};
      Object.keys(DATA).forEach((id) => {
        pick[id] = () =>
          this.go({
            step: 'case',
            sid: id,
            order: Math.random() < 0.5 ? ['A', 'B'] : ['B', 'A'],
            initial: '',
            ci: -1,
            final: '',
            cf: -1,
            added: '',
            cond: 'EG',
          });
      });
      const card = CARDS.find((c) => c.id === s.sid);
      return {
        sc,
        L: Object.assign({}, L, { accept: L.accept(L.money(sc.price)) }),
        money: { cap: L.money(sc.cap), price: L.money(sc.price) },
        lang: {
          en: zh ? 'false' : 'true',
          zh: zh ? 'true' : 'false',
          toEn: () => this.go({ lang: 'en' }),
          toZh: () => this.go({ lang: 'zh' }),
        },
        img: {
          src: '../assets/img/' + IMG[s.sid] + suffix + '.webp',
          alt: zh ? '四格插图：' + sc.title : card.caseAlt,
        },
        cards: CARDS.map((c) => {
          const z = s.lang === 'zh' && ZH[c.id];
          return {
            pick: pick[c.id],
            img: '../assets/img/' + IMG[c.id] + (z ? '-zh' : '') + '.webp',
            alt: z ? '插图：' + z.title : c.alt,
            a: z ? z.title : DATA[c.id].short,
            b: z ? z.cat : c.b,
            c: z ? '' : c.c,
          };
        }),
        steps,
        stats,
        reveal,
        hasMat: sc.mat.length > 0,
        isPick: step === 'pick',
        isCase: step === 'case',
        isInitial: step === 'initial',
        isAdvice: step === 'advice',
        isUptake: step === 'uptake',
        isDebrief: step === 'debrief',
        inFlow: step !== 'pick',
        showPanel: step === 'advice' || step === 'debrief',
        showExp: cond === 'E' || cond === 'EG',
        showMG: cond === 'G' || cond === 'EG',
        initOpts: opts(s.initial, 'initial'),
        initConf: conf(s.ci, 'ci'),
        finOpts: opts(s.final, 'final'),
        finConf: conf(s.cf, 'cf'),
        noInit,
        noFinal,
        initOp: noInit ? 0.4 : 1,
        finOp: noFinal ? 0.4 : 1,
        conds: ['C', 'E', 'G', 'EG'].map((id) => ({
          id,
          sub: subs[id],
          on: cond === id ? 'true' : 'false',
          bd: cond === id ? '#173f35' : '#cfd6d1',
          bg: cond === id ? '#e3ebe6' : '#fbfaf6',
          pick: () => this.go({ cond: id }),
        })),
        you: {
          initial: label(s.initial),
          final: label(s.final),
          ci: s.ci < 0 ? 'not set' : s.ci,
          cf: s.cf < 0 ? 'not set' : s.cf,
          mg: !followed
            ? 'Not offered: you did not follow the covered advice'
            : s.added === 'yes'
              ? 'Added for CNY ' + sc.price
              : 'Not added',
        },
        toInitial: () => this.go({ step: 'initial' }),
        toAdvice: () => {
          if (!noInit) this.go({ step: 'advice' });
        },
        toNext: () => {
          if (!noFinal) this.go({ step: followed ? 'uptake' : 'debrief' });
        },
        addIt: () => this.go({ step: 'debrief', added: 'yes' }),
        skipIt: () => this.go({ step: 'debrief', added: 'no' }),
        again: () => this.go({ step: 'pick' }),
      };
    }
  }

  const root = document.getElementById('app');
  const template = document.getElementById('try-template');
  if (root && template) {
    root.textContent = '';
    let last = '';
    window.dcLite.mount(
      root,
      template.textContent,
      TryTask,
      {},
      {
        // On a new step, return to the top and move focus to its heading.
        onRender: (task) => {
          const now = task.cur();
          const key = now.step + '/' + now.sid;
          if (last && key !== last) {
            window.scrollTo(0, 0);
            const heading = root.querySelector('h1, h2');
            if (heading) {
              heading.setAttribute('tabindex', '-1');
              heading.focus({ preventScroll: true });
            }
          }
          last = key;
        },
      },
    );
  }
})();
