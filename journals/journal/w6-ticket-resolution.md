# Week 6 : Removing the Government Attribution from the Interface

# Neutral Product Branding

## Error:

Every screen presented ShikshaSetu as an official Punjab government department website, although it is a student project hosted on its own domain:

> ShikshaSetu • Government of Punjab • Department of School Education
> (amber "Punjab Ed" chip in the header, login subtitle, page footer, privacy footer and page title)

## Relevant Context

The attribution was not in one place. It lived in a dictionary key that three components rendered, plus static copy in `index.html` and hardcoded footer text on the login page:

``` jsx
<span className="hidden sm:inline text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
  Punjab Ed
</span>
<p className="text-[11px] text-slate-500 hidden sm:block">{t('govtPunjab')}</p>
```

``` js
// en
govtPunjab: "Government of Punjab • Department of School Education",
// pa
govtPunjab: "ਪੰਜਾਬ ਸਰਕਾਰ • ਸਕੂਲ ਸਿੱਖਿਆ ਵਿਭਾਗ",
```

The same claim was repeated in `<title>`/`<meta name="description">` and in the admin, curriculum and login footer strings ("Punjab State Government School Curriculum", "Punjab Government Schools").

## Key Observation

Users judge a service by who it claims to represent, and claiming a state education department on an independent deployment is inaccurate attribution that reads as an official government portal. Duplicating that claim across a dictionary key, static HTML and hardcoded JSX also meant a partial removal would leave stale copies of the label on other screens.

## Solution

Replaced the key with a neutral subtitle that the header, login card and footer all read, removed the amber chip, and cleaned the remaining government wording in both languages:

``` jsx
<h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-none truncate">
  {t('appTitle')}
</h1>
<p className="text-[11px] text-slate-500 hidden sm:block">{t('brandSubtitle')}</p>
```

``` js
// en
brandSubtitle: "Learning & Assessment Platform",
// pa
brandSubtitle: "ਸਿੱਖਿਆ ਅਤੇ ਮੁਲਾਂਕਣ ਪਲੇਟਫਾਰਮ",
```

``` html
<title>ShikshaSetu • ਸਿੱਖਿਆ ਸੇਤੂ | Learning &amp; Assessment Platform</title>
<meta name="description" content="ShikshaSetu - Learning and Assessment Platform for Classes 8, 9, and 10" />
```

**Because**

The interface should describe the product, not an institution that does not operate it. Routing every occurrence through one translation key keeps the wording identical on the login page, header and footer, and removes the copies that would otherwise survive the next rebrand.
