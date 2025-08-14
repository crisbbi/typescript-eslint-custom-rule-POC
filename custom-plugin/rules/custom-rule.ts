// your-project/rules/no-abc-in-p-message.js
import type { TmplAstElement } from '@angular-eslint/bundled-angular-compiler';
import { getTemplateParserServices } from '@angular-eslint/utils';
import { ESLintUtils } from '@typescript-eslint/utils';

export type MessageIds = 'preferAccordionHeaderMitIconLinks';
export type Options = [];
const rule = ESLintUtils.RuleCreator.withoutDocs<Options, MessageIds>({
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Recommend to use <accordion-header-mit-icon-links> instead of <p-accordion-header> in Angular templates',
    },
    schema: [], // No options for this rule
    messages: {
      preferAccordionHeaderMitIconLinks:
        'Hier drin sollte <accordion-header-mit-icon-links> benutzt werden anstatt <p-accordion-header>, um das toggle icon auf der linken Seite anzuzeigen',
    },
  },
  defaultOptions: [],
  create(context) {
    const parserService = getTemplateParserServices(context);

    return {
      'Element$1[name="p-accordion-panel"]'(node: TmplAstElement) {
        console.log('--- Rule Debug: Found <p-accordion-panel>', node);
        const accordionHeaderChild = node.children.find(
          (child) => (child as TmplAstElement).name === 'p-accordion-header'
        );
        console.log(
          '--- Rule Debug: Found <p-accordion-header> as child',
          accordionHeaderChild
        );

        if (accordionHeaderChild) {
          const accordionHeaderNode = accordionHeaderChild as TmplAstElement;
          const loc = parserService.convertNodeSourceSpanToLoc(accordionHeaderNode.sourceSpan);
          context.report({
            loc,
            messageId: 'preferAccordionHeaderMitIconLinks',
          });
        }
      },
    };
  },
});
export = rule;
