import { subscribe } from "valtio";
import { setupL10N, t } from "./libs/l10n";
import zhCN from "./translations/zhCN";

let pluginName: string;
let unsubscribe: () => void;

export async function load(_name: string) {
  pluginName = _name;

  setupL10N(orca.state.locale, { "zh-CN": zhCN });

  await orca.plugins.setSettingsSchema(pluginName, {
    inlineRef: {
      label: t("Inline Reference"),
      description: t("Alternative inline reference style"),
      type: "boolean",
      defaultValue: false,
    },
    inlineCode: {
      label: t("Inline Code"),
      description: t("Alternative inline code style"),
      type: "boolean",
      defaultValue: false,
    },
    headings: {
      label: t("Headings"),
      description: t("Alternative heading style"),
      type: "boolean",
      defaultValue: false,
    },
  });

  unsubscribe = subscribe(orca.state.plugins[pluginName]!, processOptions);

  processOptions();

  console.log(`${pluginName} loaded.`);
}

export async function unload() {
  unsubscribe();
  orca.themes.removeCSSResources(`${pluginName}.inlineRef`);
  orca.themes.removeCSSResources(`${pluginName}.inlineCode`);
  orca.themes.removeCSSResources(`${pluginName}.headings`);
}

function processOptions() {
  const settings = orca.state.plugins[pluginName]!.settings ?? {};

  if (settings.inlineRef) {
    orca.themes.injectCSSResource(
      `${pluginName}/dist/inline-ref.css`,
      `${pluginName}.inlineRef`,
    );
  } else {
    orca.themes.removeCSSResources(`${pluginName}.inlineRef`);
  }

  if (settings.inlineCode) {
    orca.themes.injectCSSResource(
      `${pluginName}/dist/inline-code.css`,
      `${pluginName}.inlineCode`,
    );
  } else {
    orca.themes.removeCSSResources(`${pluginName}.inlineCode`);
  }

  if (settings.headings) {
    orca.themes.injectCSSResource(
      `${pluginName}/dist/headings.css`,
      `${pluginName}.headings`,
    );
  } else {
    orca.themes.removeCSSResources(`${pluginName}.headings`);
  }
}
