(() => {
  const case001 = 'RULES-NOTE-SUBMITTED-AUTO-001';
  const case003 = 'RULES-NOTE-SUBMITTED-AUTO-003';
  const navigation = 'Open Spaces > Projects > AI_QA_TEST project > Rules';
  const buttons = 'button, [role="button"], [role="tab"], a[href]';
  const dialogContainers = 'mat-mdc-dialog-container, [role="dialog"]';

  const steps = {
    1: { text: navigation, targets: [{ selector: buttons, name: /^Rules$/i, project: true }] },
    2: { text: 'Click New Rule', targets: [{ selector: buttons, name: /^New Rule$/i, project: true }] },
    3: { text: 'Enter Rule Name AI_QA_TEST_NS_<run ID>', targets: [{ selector: 'input[data-testid="create-new-rule-input-name"]', dialog: true }] },
    4: {
      text: 'Select the Note Submitted trigger',
      targets: [
        { selector: 'mat-radio-button, [role="radio"]', name: /^Note Submitted(?:\s+NEW)?$/i, dialog: true },
        { selector: buttons, name: /^Next$/i, tab: 'Details', dialog: true }
      ]
    },
    5: {
      text: 'Select both templates',
      targets: [
        { selector: 'mat-select, [role="combobox"]', name: /^(?:Select )?Note Templates$/i, dialog: true, collapsed: true }
      ]
    },
    6: {
      text: 'Save',
      targets: [
        { selector: buttons, name: /^Save but Don['’]t Activate$/i, dialog: true },
        { selector: buttons, name: /^Next$/i, tab: /^(Trigger|Alert)$/, dialog: true }
      ]
    }
  };
  const readTriggers = {
    text: 'Read the Trigger Type options',
    allowNoTarget: true,
    targets: [{ selector: buttons, name: /^Next$/i, tab: 'Details', dialog: true }]
  };

  const normalize = value => value?.replace(/\s+/g, ' ').trim();
  const projectPath = /^\/aware\/projects\/project\/\d+(?:\/|$)/;
  const isPilot = id => id === case001 || id === case003;

  function forStep(item, index) {
    if (!isPilot(item?.id) || (item.id === case001 && index > 3)) return;
    const step = item.id === case001 && index === 3 ? readTriggers : steps[index];
    if (step && normalize(item.steps[index]) === step.text) return step;
  }

  function dialogSurface(doc) {
    const dialogs = [...doc.querySelectorAll(dialogContainers)].filter(node =>
      node.getClientRects().length && node.getAttribute('aria-hidden') !== 'true');
    const dialog = dialogs.at(-1);
    if (!dialog || normalize(dialog.querySelector('h1, h2, [role="heading"]')?.textContent) !== 'New Rule') return;
    return dialog.querySelector('.mat-mdc-dialog-surface') ?? dialog;
  }

  function names(doc, node) {
    const referenced = node.getAttribute('aria-labelledby')?.split(/\s+/).map(id => doc.getElementById(id)?.textContent).join(' ');
    const formLabel = node.closest('mat-form-field')?.querySelector('mat-label, label')?.textContent;
    return [node.getAttribute('aria-label'), referenced, formLabel, node.innerText].map(normalize).filter(Boolean);
  }

  function visibleRect(doc, node, width, height) {
    if (node.closest('[hidden], [inert], [aria-hidden="true"], [aria-disabled="true"], [disabled]') ||
        node.matches(':disabled, .mat-mdc-radio-disabled, .mat-mdc-select-disabled') ||
        node.querySelector('input[type="radio"]:disabled') ||
        !node.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
    const bounds = node.getBoundingClientRect();
    const left = Math.max(0, bounds.left);
    const top = Math.max(0, bounds.top);
    const right = Math.min(width, bounds.right);
    const bottom = Math.min(height, bounds.bottom);
    if (right <= left || bottom <= top) return;
    const hit = doc.elementFromPoint((left + right) / 2, (top + bottom) / 2);
    if (!node.contains(hit)) return;
    return { left, top, right, bottom };
  }

  function resolve(doc, step, dialog, pathname, width, height) {
    if (!step) return;
    for (const target of step.targets) {
      if (target.project && (!projectPath.test(pathname) || dialog)) continue;
      const scope = target.dialog ? dialog : doc;
      if (!scope) continue;
      if (target.tab) {
        const selected = scope.querySelector('[role="tab"][aria-selected="true"]');
        const activeTab = normalize(selected?.querySelector('.mat-step-label')?.textContent ?? selected?.textContent);
        if (typeof target.tab === 'string' ? activeTab !== target.tab : !target.tab.test(activeTab ?? '')) continue;
      }
      const matches = [...scope.querySelectorAll(target.selector)].filter(node =>
        (!target.collapsed || node.getAttribute('aria-expanded') !== 'true') &&
        (!target.name || names(doc, node).some(name => target.name.test(name))));
      const visible = matches.map(node => visibleRect(doc, node, width, height)).filter(Boolean);
      if (visible.length) return visible.length === 1 ? visible[0] : undefined;
    }
  }

  globalThis.qaRunnerGuidedSteps = { isPilot, forStep, dialogSurface, resolve };
})();
