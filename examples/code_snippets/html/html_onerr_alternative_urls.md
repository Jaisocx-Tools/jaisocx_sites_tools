
# html code snippets



## aim of the setup



## on url error

### alternative url


#### preloading link

  >  💡  fetchpriority="medium" or fetchpriority="low".
  > 
  >      ❌  on cdn fallback fetchpriority="high" results in **blank screen** in browser's tab in few cases,
  >           the site never loads, the `onerror` event handler never invokes.



##### favicon. alternative url preloading link

```html
  <link
      rel="preload"
      fetchpriority="medium"
      as="image"
      type="image/x-icon"
      href="https://local.basetasks.site:8447/cdn/favicon/Icon_Jaisocx.ico"
      href-fallback="favicon/Icon_Jaisocx.ico"
      onerror="javascript: ( () => { this.href = this.getAttribute( 'href-fallback' ); this.onerror = null; } )();"
  />
```





##### image. alternative url preloading link

```html

  <link
      rel="preload"
      fetchpriority="medium"
      as="image"
      type="image/svg"
      href="https://local.basetasks.site:8447/cdn/software_labels/Jaisocx/js_serverside_tm_label_jaisocx.svg"
      href-fallback="software_labels/Jaisocx/js_serverside_tm_label_jaisocx.svg"
      onerror="javascript: ( () => { this.href = this.getAttribute( 'href-fallback' ); this.onerror = null; } )();"
  />

```





##### style. alternative url preloading link

```html
  <link
      rel="preload"
      fetchpriority="medium"
      as="style"
      type="text/css"
      charset="utf-8"
      href="https://local.basetasks.site:8447/cdn/clean_start_zero__20261020/MediaAndStyles/clean_start_zero__site.css"
      href-fallback="MediaAndStyles/clean_start_zero__site.css"
      onerror="javascript: ( () => { this.href = this.getAttribute( 'href-fallback' ); this.onerror = null; } )();"
  />
```





#### loading urls. alternative url. on url error


##### favicon. alternative url. on url error

```html
  <link
      rel="favicon"
      type="image/x-icon"
      href="https://local.basetasks.site:8447/cdn/favicon/Icon_Jaisocx.ico"
      href-fallback="favicon/Icon_Jaisocx.ico"
      onerror="javascript: ( () => { this.href = this.getAttribute( 'href-fallback' ); this.onerror = null; } )();"
  />
```



##### image. alternative url. on url error

  >  💡  onerror sets other onerror event handler, 
  >        that removes the <img /> tag if the fallback url didn't send image.

```html
  <block>
    <img
      src="https://local.basetasks.site:8447/cdn/software_labels/Jaisocx/js_serverside_tm_label_jaisocx.svg"
      src-fallback="software_labels/Jaisocx/js_serverside_tm_label_jaisocx.svg"
      onerror="javascript: ( () => { this.src = this.getAttribute( 'src-fallback' ); this.onerror = () => { let tag_parent = this.closest( 'block' ); let tag_img = this.closest( 'img' ); tag_parent.remove( tag_img ); this.onerror = null; }; } )();"
    />
  </block>
```



##### style. alternative url. on url error

```html
  <link
      rel="stylesheet"
      type="text/css"
      charset="utf-8"
      href="https://local.basetasks.site:8447/cdn/clean_start_zero__20261020/MediaAndStyles/clean_start_zero__site.css"
      href-fallback="MediaAndStyles/clean_start_zero__site.css"
      onerror="javascript: ( () => { this.href = this.getAttribute( 'href-fallback' ); this.onerror = null; } )();"
  />
```



##### script. alternative url. on url error

```html
  <script
      type="text/javascript"
      charset="utf-8"
      src="../../@namespace/package-name/script.js"
      src-fallback="node_modules/@namespace/package-name/script.js"
      onerror="javascript: ( () => { this.src = this.getAttribute( 'src-fallback' ); this.onerror = null; } )();"
  />
```



### image remove. on url error

>  💡  onerror event handler removes the <img /> tag if the fallback url didn't send image.


```html
  <block>
    <img
        src="https://local.basetasks.site:8447/cdn/software_labels/Jaisocx/js_serverside_tm_label_jaisocx.svg"
        onerror="javascript: ( () => { let tag_parent = this.closest( 'block' ); let tag_img = this.closest( 'img' ); tag_parent.remove( tag_img ); this.onerror = null; } )();"
    />
  </block>
```


---



Have a nice day, Jaisocx Inc. Software Architect Illia Polianskyi





