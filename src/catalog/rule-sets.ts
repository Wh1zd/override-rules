import { CDN_URL } from "./endpoints";
import type { RuleProvider } from "../types/clash";

export const ruleSets = {
    ADBlock: {
        type: "http",
        behavior: "domain",
        format: "yaml",
        interval: 86400,
        url: `${CDN_URL}/gh/217heidai/adblockfilters@main/rules/adblockmihomolite.yaml`,
        path: "./ruleset/ADBlock.yaml",
    },
    StaticResources: {
        type: "http",
        behavior: "domain",
        format: "text",
        interval: 86400,
        url: "https://ruleset.skk.moe/Clash/domainset/cdn.txt",
        path: "./ruleset/StaticResources.txt",
    },
    CDNResources: {
        type: "http",
        behavior: "classical",
        format: "text",
        interval: 86400,
        url: "https://ruleset.skk.moe/Clash/non_ip/cdn.txt",
        path: "./ruleset/CDNResources.txt",
    },
    SteamFix: {
        type: "http",
        behavior: "classical",
        format: "text",
        interval: 86400,
        url: `${CDN_URL}/gh/Wh1zd/override-rules@main/ruleset/SteamFix.list`,
        path: "./ruleset/SteamFix.list",
    },
    SteamCN: {
        type: "http",
        behavior: "classical",
        format: "yaml",
        interval: 86400,
        url: `${CDN_URL}/gh/blackmatrix7/ios_rule_script@master/rule/Clash/SteamCN/SteamCN.yaml`,
        path: "./ruleset/SteamCN.yaml",
    },
    Steam: {
        type: "http",
        behavior: "classical",
        format: "yaml",
        interval: 86400,
        url: `${CDN_URL}/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Steam/Steam.yaml`,
        path: "./ruleset/Steam.yaml",
    },
    Roblox: {
        type: "http",
        behavior: "classical",
        format: "yaml",
        interval: 86400,
        url: "https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Game/Roblox/Roblox.yaml",
        path: "./ruleset/Roblox.yaml",
    },
    Emby: {
        type: "http",
        behavior: "classical",
        format: "text",
        interval: 86400,
        url: "https://gist.githubusercontent.com/Wh1zd/05eafe178495df357821f91825a1a430/raw/Emby.list",
        path: "./ruleset/Emby.txt",
    },
    AdditionalFilter: {
        type: "http",
        behavior: "classical",
        format: "text",
        interval: 86400,
        url: `${CDN_URL}/gh/Wh1zd/override-rules@main/ruleset/AdditionalFilter.list`,
        path: "./ruleset/AdditionalFilter.list",
    },
    AdditionalCDNResources: {
        type: "http",
        behavior: "classical",
        format: "text",
        interval: 86400,
        url: `${CDN_URL}/gh/Wh1zd/override-rules@main/ruleset/AdditionalCDNResources.list`,
        path: "./ruleset/AdditionalCDNResources.list",
    },
    Crypto: {
        type: "http",
        behavior: "classical",
        format: "text",
        interval: 86400,
        url: `${CDN_URL}/gh/Wh1zd/override-rules@main/ruleset/Crypto.list`,
        path: "./ruleset/Crypto.list",
    },
    linkedin: {
        type: "http",
        behavior: "classical",
        format: "yaml",
        interval: 86400,
        url: `${CDN_URL}/gh/blackmatrix7/ios_rule_script@master/rule/Clash/LinkedIn/LinkedIn.yaml`,
        path: "./ruleset/linkedin.yaml",
    },
    facebook: {
        type: "http",
        behavior: "classical",
        format: "yaml",
        interval: 86400,
        url: `${CDN_URL}/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Facebook/Facebook.yaml`,
        path: "./ruleset/facebook.yaml",
    },
    whatsapp: {
        type: "http",
        behavior: "classical",
        format: "yaml",
        interval: 86400,
        url: `${CDN_URL}/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Whatsapp/Whatsapp.yaml`,
        path: "./ruleset/whatsapp.yaml",
    },
    Microsoft: {
        type: "http",
        behavior: "classical",
        format: "yaml",
        interval: 86400,
        url: `${CDN_URL}/gh/blackmatrix7/ios_rule_script@master/rule/Clash/Microsoft/Microsoft.yaml`,
        path: "./ruleset/Microsoft.yaml",
    },
    GFWList: {
        type: "http",
        behavior: "domain",
        format: "yaml",
        interval: 86400,
        url: "https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/gfw.txt",
        path: "./ruleset/GFWList.yaml",
    },
} as const satisfies Record<string, RuleProvider>;

export const adblockAlternatives = {
    1: {
        type: "http",
        behavior: "domain",
        format: "mrs",
        interval: 86400,
        url: "https://adrules.top/adrules-mihomo.mrs",
        path: "./ruleset/ADBlock.mrs",
    },
    3: {
        type: "http",
        behavior: "domain",
        format: "mrs",
        interval: 86400,
        url: `${CDN_URL}/gh/TG-Twilight/AWAvenue-Ads-Rule@main/Filters/AWAvenue-Ads-Rule-Clash.mrs`,
        path: "./ruleset/ADBlock.mrs",
    },
} satisfies Record<1 | 3, RuleProvider>;

/** 所有合法的规则集名称。 */
export type RuleSetKey = keyof typeof ruleSets;

/**
 * 生成一条 `RULE-SET` 规则。
 * @param key - 规则集名称，必须是已注册的 `RuleSetKey`
 * @param target - 命中的目标策略组或动作（DIRECT/REJECT 等）
 */
export function ruleSet(key: RuleSetKey, target: string): string {
    return `RULE-SET,${key},${target}`;
}
