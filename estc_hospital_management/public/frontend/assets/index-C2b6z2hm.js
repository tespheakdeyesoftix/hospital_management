import{H as gt,c as v,o as f,a as M,m as h,B as Z,k as et,l as w,I as A,J as vt,K as $t,L as bt,M as dt,R as G,T as j,N as T,e as P,F as E,p as lt,g as U,O as kt,P as Lt,Q as ut,S as ct,U as X,V as Vt,W as ht,X as nt,Y as Mt,Z as D,_ as Tt,x as pt,w as Y,d as st,$ as Pt,t as R,a0 as Bt,a1 as Kt,b as tt}from"./index-BRs0lCJ0.js";var yt={name:"BlankIcon",extends:gt};function Rt(e,t,i,n,o,s){return f(),v("svg",h({width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg"},e.pti()),t[0]||(t[0]=[M("rect",{width:"1",height:"1",fill:"currentColor","fill-opacity":"0"},null,-1)]),16)}yt.render=Rt;var Ot={name:"SearchIcon",extends:gt};function Ht(e,t,i,n,o,s){return f(),v("svg",h({width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg"},e.pti()),t[0]||(t[0]=[M("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",fill:"currentColor"},null,-1)]),16)}Ot.render=Ht;var Dt=`
    .p-iconfield {
        position: relative;
        display: block;
    }

    .p-inputicon {
        position: absolute;
        top: 50%;
        margin-top: calc(-1 * (dt('icon.size') / 2));
        color: dt('iconfield.icon.color');
        line-height: 1;
        z-index: 1;
    }

    .p-iconfield .p-inputicon:first-child {
        inset-inline-start: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputicon:last-child {
        inset-inline-end: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputtext:not(:first-child),
    .p-iconfield .p-inputwrapper:not(:first-child) .p-inputtext {
        padding-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield .p-inputtext:not(:last-child) {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield:has(.p-inputfield-sm) .p-inputicon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
        margin-top: calc(-1 * (dt('form.field.sm.font.size') / 2));
    }

    .p-iconfield:has(.p-inputfield-lg) .p-inputicon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
        margin-top: calc(-1 * (dt('form.field.lg.font.size') / 2));
    }
`,At={root:"p-iconfield"},Et=Z.extend({name:"iconfield",style:Dt,classes:At}),Nt={name:"BaseIconField",extends:et,style:Et,provide:function(){return{$pcIconField:this,$parentInstance:this}}},It={name:"IconField",extends:Nt,inheritAttrs:!1};function Gt(e,t,i,n,o,s){return f(),v("div",h({class:e.cx("root")},e.ptmi("root")),[w(e.$slots,"default")],16)}It.render=Gt;var jt={root:"p-inputicon"},Wt=Z.extend({name:"inputicon",classes:jt}),Ut={name:"BaseInputIcon",extends:et,style:Wt,props:{class:null},provide:function(){return{$pcInputIcon:this,$parentInstance:this}}},xt={name:"InputIcon",extends:Ut,inheritAttrs:!1,computed:{containerClass:function(){return[this.cx("root"),this.class]}}};function qt(e,t,i,n,o,s){return f(),v("span",h({class:s.containerClass},e.ptmi("root"),{"aria-hidden":"true"}),[w(e.$slots,"default")],16)}xt.render=qt;var St={name:"BaseEditableHolder",extends:et,emits:["update:modelValue","value-change"],props:{modelValue:{type:null,default:void 0},defaultValue:{type:null,default:void 0},name:{type:String,default:void 0},invalid:{type:Boolean,default:void 0},disabled:{type:Boolean,default:!1},formControl:{type:Object,default:void 0}},inject:{$parentInstance:{default:void 0},$pcForm:{default:void 0},$pcFormField:{default:void 0}},data:function(){return{d_value:this.defaultValue!==void 0?this.defaultValue:this.modelValue}},watch:{modelValue:function(t){this.d_value=t},defaultValue:function(t){this.d_value=t},$formName:{immediate:!0,handler:function(t){var i,n;this.formField=((i=this.$pcForm)===null||i===void 0||(n=i.register)===null||n===void 0?void 0:n.call(i,t,this.$formControl))||{}}},$formControl:{immediate:!0,handler:function(t){var i,n;this.formField=((i=this.$pcForm)===null||i===void 0||(n=i.register)===null||n===void 0?void 0:n.call(i,this.$formName,t))||{}}},$formDefaultValue:{immediate:!0,handler:function(t){this.d_value!==t&&(this.d_value=t)}},$formValue:{immediate:!1,handler:function(t){var i;(i=this.$pcForm)!==null&&i!==void 0&&i.getFieldState(this.$formName)&&t!==this.d_value&&(this.d_value=t)}}},formField:{},methods:{writeValue:function(t,i){var n,o;this.controlled&&(this.d_value=t,this.$emit("update:modelValue",t)),this.$emit("value-change",t),(n=(o=this.formField).onChange)===null||n===void 0||n.call(o,{originalEvent:i,value:t})},findNonEmpty:function(){for(var t=arguments.length,i=new Array(t),n=0;n<t;n++)i[n]=arguments[n];return i.find(A)}},computed:{$filled:function(){return A(this.d_value)},$invalid:function(){var t,i;return!this.$formNovalidate&&this.findNonEmpty(this.invalid,(t=this.$pcFormField)===null||t===void 0||(t=t.$field)===null||t===void 0?void 0:t.invalid,(i=this.$pcForm)===null||i===void 0||(i=i.getFieldState(this.$formName))===null||i===void 0?void 0:i.invalid)},$formName:function(){var t;return this.$formNovalidate?void 0:this.name||((t=this.$formControl)===null||t===void 0?void 0:t.name)},$formControl:function(){var t;return this.formControl||((t=this.$pcFormField)===null||t===void 0?void 0:t.formControl)},$formNovalidate:function(){var t;return(t=this.$formControl)===null||t===void 0?void 0:t.novalidate},$formDefaultValue:function(){var t,i;return this.findNonEmpty(this.d_value,(t=this.$pcFormField)===null||t===void 0?void 0:t.initialValue,(i=this.$pcForm)===null||i===void 0||(i=i.initialValues)===null||i===void 0?void 0:i[this.$formName])},$formValue:function(){var t,i;return this.findNonEmpty((t=this.$pcFormField)===null||t===void 0||(t=t.$field)===null||t===void 0?void 0:t.value,(i=this.$pcForm)===null||i===void 0||(i=i.getFieldState(this.$formName))===null||i===void 0?void 0:i.value)},controlled:function(){return this.$inProps.hasOwnProperty("modelValue")||!this.$inProps.hasOwnProperty("modelValue")&&!this.$inProps.hasOwnProperty("defaultValue")},filled:function(){return this.$filled}}},_t={name:"BaseInput",extends:St,props:{size:{type:String,default:null},fluid:{type:Boolean,default:null},variant:{type:String,default:null}},inject:{$parentInstance:{default:void 0},$pcFluid:{default:void 0}},computed:{$variant:function(){var t;return(t=this.variant)!==null&&t!==void 0?t:this.$primevue.config.inputStyle||this.$primevue.config.inputVariant},$fluid:function(){var t;return(t=this.fluid)!==null&&t!==void 0?t:!!this.$pcFluid},hasFluid:function(){return this.$fluid}}},Zt=`
    .p-inputtext {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('inputtext.color');
        background: dt('inputtext.background');
        padding-block: dt('inputtext.padding.y');
        padding-inline: dt('inputtext.padding.x');
        border: 1px solid dt('inputtext.border.color');
        transition:
            background dt('inputtext.transition.duration'),
            color dt('inputtext.transition.duration'),
            border-color dt('inputtext.transition.duration'),
            outline-color dt('inputtext.transition.duration'),
            box-shadow dt('inputtext.transition.duration');
        appearance: none;
        border-radius: dt('inputtext.border.radius');
        outline-color: transparent;
        box-shadow: dt('inputtext.shadow');
    }

    .p-inputtext:enabled:hover {
        border-color: dt('inputtext.hover.border.color');
    }

    .p-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
        box-shadow: dt('inputtext.focus.ring.shadow');
        outline: dt('inputtext.focus.ring.width') dt('inputtext.focus.ring.style') dt('inputtext.focus.ring.color');
        outline-offset: dt('inputtext.focus.ring.offset');
    }

    .p-inputtext.p-invalid {
        border-color: dt('inputtext.invalid.border.color');
    }

    .p-inputtext.p-variant-filled {
        background: dt('inputtext.filled.background');
    }

    .p-inputtext.p-variant-filled:enabled:hover {
        background: dt('inputtext.filled.hover.background');
    }

    .p-inputtext.p-variant-filled:enabled:focus {
        background: dt('inputtext.filled.focus.background');
    }

    .p-inputtext:disabled {
        opacity: 1;
        background: dt('inputtext.disabled.background');
        color: dt('inputtext.disabled.color');
    }

    .p-inputtext::placeholder {
        color: dt('inputtext.placeholder.color');
    }

    .p-inputtext.p-invalid::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }

    .p-inputtext-sm {
        font-size: dt('inputtext.sm.font.size');
        padding-block: dt('inputtext.sm.padding.y');
        padding-inline: dt('inputtext.sm.padding.x');
    }

    .p-inputtext-lg {
        font-size: dt('inputtext.lg.font.size');
        padding-block: dt('inputtext.lg.padding.y');
        padding-inline: dt('inputtext.lg.padding.x');
    }

    .p-inputtext-fluid {
        width: 100%;
    }
`,Jt={root:function(t){var i=t.instance,n=t.props;return["p-inputtext p-component",{"p-filled":i.$filled,"p-inputtext-sm p-inputfield-sm":n.size==="small","p-inputtext-lg p-inputfield-lg":n.size==="large","p-invalid":i.$invalid,"p-variant-filled":i.$variant==="filled","p-inputtext-fluid":i.$fluid}]}},Qt=Z.extend({name:"inputtext",style:Zt,classes:Jt}),Xt={name:"BaseInputText",extends:_t,style:Qt,provide:function(){return{$pcInputText:this,$parentInstance:this}}};function q(e){"@babel/helpers - typeof";return q=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},q(e)}function Yt(e,t,i){return(t=te(t))in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function te(e){var t=ee(e,"string");return q(t)=="symbol"?t:t+""}function ee(e,t){if(q(e)!="object"||!e)return e;var i=e[Symbol.toPrimitive];if(i!==void 0){var n=i.call(e,t);if(q(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var wt={name:"InputText",extends:Xt,inheritAttrs:!1,methods:{onInput:function(t){this.writeValue(t.target.value,t)}},computed:{attrs:function(){return h(this.ptmi("root",{context:{filled:this.$filled,disabled:this.disabled}}),this.formField)},dataP:function(){return vt(Yt({invalid:this.$invalid,fluid:this.$fluid,filled:this.$variant==="filled"},this.size,this.size))}}},ie=["value","name","disabled","aria-invalid","data-p"];function ne(e,t,i,n,o,s){return f(),v("input",h({type:"text",class:e.cx("root"),value:e.d_value,name:e.name,disabled:e.disabled,"aria-invalid":e.$invalid||void 0,"data-p":s.dataP,onInput:t[0]||(t[0]=function(){return s.onInput&&s.onInput.apply(s,arguments)})},s.attrs),null,16,ie)}wt.render=ne;var se=`
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`,oe=`
.p-virtualscroller {
    position: relative;
    overflow: auto;
    contain: strict;
    transform: translateZ(0);
    will-change: scroll-position;
    outline: 0 none;
}

.p-virtualscroller-content {
    position: absolute;
    top: 0;
    left: 0;
    min-height: 100%;
    min-width: 100%;
    will-change: transform;
}

.p-virtualscroller-spacer {
    position: absolute;
    top: 0;
    left: 0;
    height: 1px;
    width: 1px;
    transform-origin: 0 0;
    pointer-events: none;
}

.p-virtualscroller-loader {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.p-virtualscroller-loader-mask {
    display: flex;
    align-items: center;
    justify-content: center;
}

.p-virtualscroller-horizontal > .p-virtualscroller-content {
    display: flex;
}

.p-virtualscroller-inline .p-virtualscroller-content {
    position: static;
}

.p-virtualscroller .p-virtualscroller-loading {
    transform: none !important;
    min-height: 0;
    position: sticky;
    inset-block-start: 0;
    inset-inline-start: 0;
}
`,ft=Z.extend({name:"virtualscroller",css:oe,style:se}),le={name:"BaseVirtualScroller",extends:et,props:{id:{type:String,default:null},style:null,class:null,items:{type:Array,default:null},itemSize:{type:[Number,Array],default:0},scrollHeight:null,scrollWidth:null,orientation:{type:String,default:"vertical"},numToleratedItems:{type:Number,default:null},delay:{type:Number,default:0},resizeDelay:{type:Number,default:10},lazy:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},loaderDisabled:{type:Boolean,default:!1},columns:{type:Array,default:null},loading:{type:Boolean,default:!1},showSpacer:{type:Boolean,default:!0},showLoader:{type:Boolean,default:!1},tabindex:{type:Number,default:0},inline:{type:Boolean,default:!1},step:{type:Number,default:0},appendOnly:{type:Boolean,default:!1},autoSize:{type:Boolean,default:!1}},style:ft,provide:function(){return{$pcVirtualScroller:this,$parentInstance:this}},beforeMount:function(){var t;ft.loadCSS({nonce:(t=this.$primevueConfig)===null||t===void 0||(t=t.csp)===null||t===void 0?void 0:t.nonce})}};function _(e){"@babel/helpers - typeof";return _=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},_(e)}function mt(e,t){var i=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),i.push.apply(i,n)}return i}function W(e){for(var t=1;t<arguments.length;t++){var i=arguments[t]!=null?arguments[t]:{};t%2?mt(Object(i),!0).forEach(function(n){Ft(e,n,i[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(i)):mt(Object(i)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(i,n))})}return e}function Ft(e,t,i){return(t=re(t))in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function re(e){var t=ae(e,"string");return _(t)=="symbol"?t:t+""}function ae(e,t){if(_(e)!="object"||!e)return e;var i=e[Symbol.toPrimitive];if(i!==void 0){var n=i.call(e,t);if(_(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var zt={name:"VirtualScroller",extends:le,inheritAttrs:!1,emits:["update:numToleratedItems","scroll","scroll-index-change","lazy-load"],data:function(){var t=this.isBoth();return{first:t?{rows:0,cols:0}:0,last:t?{rows:0,cols:0}:0,page:t?{rows:0,cols:0}:0,numItemsInViewport:t?{rows:0,cols:0}:0,lastScrollPos:t?{top:0,left:0}:0,d_numToleratedItems:this.numToleratedItems,d_loading:this.loading,loaderArr:[],spacerStyle:{},contentStyle:{}}},element:null,content:null,lastScrollPos:null,scrollTimeout:null,resizeTimeout:null,defaultWidth:0,defaultHeight:0,defaultContentWidth:0,defaultContentHeight:0,isRangeChanged:!1,lazyLoadState:{},resizeListener:null,resizeObserver:null,initialized:!1,watch:{numToleratedItems:function(t){this.d_numToleratedItems=t},loading:function(t,i){this.lazy&&t!==i&&t!==this.d_loading&&(this.d_loading=t)},items:{handler:function(t,i){(!i||i.length!==(t||[]).length)&&(this.init(),this.calculateAutoSize())},deep:!0},itemSize:function(){this.init(),this.calculateAutoSize()},orientation:function(){this.lastScrollPos=this.isBoth()?{top:0,left:0}:0},scrollHeight:function(){this.init(),this.calculateAutoSize()},scrollWidth:function(){this.init(),this.calculateAutoSize()}},mounted:function(){this.viewInit(),this.lastScrollPos=this.isBoth()?{top:0,left:0}:0,this.lazyLoadState=this.lazyLoadState||{}},updated:function(){!this.initialized&&this.viewInit()},unmounted:function(){this.unbindResizeListener(),this.initialized=!1},methods:{viewInit:function(){dt(this.element)&&(this.setContentEl(this.content),this.init(),this.calculateAutoSize(),this.defaultWidth=G(this.element),this.defaultHeight=j(this.element),this.defaultContentWidth=G(this.content),this.defaultContentHeight=j(this.content),this.initialized=!0),this.element&&this.bindResizeListener()},init:function(){this.disabled||(this.setSize(),this.calculateOptions(),this.setSpacerSize())},isVertical:function(){return this.orientation==="vertical"},isHorizontal:function(){return this.orientation==="horizontal"},isBoth:function(){return this.orientation==="both"},scrollTo:function(t){this.element&&this.element.scrollTo(t)},scrollToIndex:function(t){var i=this,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"auto",o=this.isBoth(),s=this.isHorizontal(),l=o?t.every(function($){return $>-1}):t>-1;if(l){var r=this.first,a=this.element,u=a.scrollTop,d=u===void 0?0:u,c=a.scrollLeft,b=c===void 0?0:c,F=this.calculateNumItems(),p=F.numToleratedItems,I=this.getContentPosition(),C=this.itemSize,z=function(){var x=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,B=arguments.length>1?arguments[1]:void 0;return x<=B?0:x},g=function(x,B,H){return x*B+H},V=function(){var x=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,B=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return i.scrollTo({left:x,top:B,behavior:n})},y=o?{rows:0,cols:0}:0,m=!1,O=!1;o?(y={rows:z(t[0],p[0]),cols:z(t[1],p[1])},V(g(y.cols,C[1],I.left),g(y.rows,C[0],I.top)),O=this.lastScrollPos.top!==d||this.lastScrollPos.left!==b,m=y.rows!==r.rows||y.cols!==r.cols):(y=z(t,p),s?V(g(y,C,I.left),d):V(b,g(y,C,I.top)),O=this.lastScrollPos!==(s?b:d),m=y!==r),this.isRangeChanged=m,O&&(this.first=y)}},scrollInView:function(t,i){var n=this,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"auto";if(i){var s=this.isBoth(),l=this.isHorizontal(),r=s?t.every(function(C){return C>-1}):t>-1;if(r){var a=this.getRenderedRange(),u=a.first,d=a.viewport,c=function(){var z=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,g=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return n.scrollTo({left:z,top:g,behavior:o})},b=i==="to-start",F=i==="to-end";if(b){if(s)d.first.rows-u.rows>t[0]?c(d.first.cols*this.itemSize[1],(d.first.rows-1)*this.itemSize[0]):d.first.cols-u.cols>t[1]&&c((d.first.cols-1)*this.itemSize[1],d.first.rows*this.itemSize[0]);else if(d.first-u>t){var p=(d.first-1)*this.itemSize;l?c(p,0):c(0,p)}}else if(F){if(s)d.last.rows-u.rows<=t[0]+1?c(d.first.cols*this.itemSize[1],(d.first.rows+1)*this.itemSize[0]):d.last.cols-u.cols<=t[1]+1&&c((d.first.cols+1)*this.itemSize[1],d.first.rows*this.itemSize[0]);else if(d.last-u<=t+1){var I=(d.first+1)*this.itemSize;l?c(I,0):c(0,I)}}}}else this.scrollToIndex(t,o)},getRenderedRange:function(){var t=function(c,b){return Math.floor(c/(b||c))},i=this.first,n=0;if(this.element){var o=this.isBoth(),s=this.isHorizontal(),l=this.element,r=l.scrollTop,a=l.scrollLeft;if(o)i={rows:t(r,this.itemSize[0]),cols:t(a,this.itemSize[1])},n={rows:i.rows+this.numItemsInViewport.rows,cols:i.cols+this.numItemsInViewport.cols};else{var u=s?a:r;i=t(u,this.itemSize),n=i+this.numItemsInViewport}}return{first:this.first,last:this.last,viewport:{first:i,last:n}}},calculateNumItems:function(){var t=this.isBoth(),i=this.isHorizontal(),n=this.itemSize,o=this.getContentPosition(),s=this.element?this.element.offsetWidth-o.left:0,l=this.element?this.element.offsetHeight-o.top:0,r=function(b,F){return Math.ceil(b/(F||b))},a=function(b){return Math.ceil(b/2)},u=t?{rows:r(l,n[0]),cols:r(s,n[1])}:r(i?s:l,n),d=this.d_numToleratedItems||(t?[a(u.rows),a(u.cols)]:a(u));return{numItemsInViewport:u,numToleratedItems:d}},calculateOptions:function(){var t=this,i=this.isBoth(),n=this.first,o=this.calculateNumItems(),s=o.numItemsInViewport,l=o.numToleratedItems,r=function(d,c,b){var F=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;return t.getLast(d+c+(d<b?2:3)*b,F)},a=i?{rows:r(n.rows,s.rows,l[0]),cols:r(n.cols,s.cols,l[1],!0)}:r(n,s,l);this.last=a,this.numItemsInViewport=s,this.d_numToleratedItems=l,this.$emit("update:numToleratedItems",this.d_numToleratedItems),this.showLoader&&(this.loaderArr=i?Array.from({length:s.rows}).map(function(){return Array.from({length:s.cols})}):Array.from({length:s})),this.lazy&&Promise.resolve().then(function(){var u;t.lazyLoadState={first:t.step?i?{rows:0,cols:n.cols}:0:n,last:Math.min(t.step?t.step:a,((u=t.items)===null||u===void 0?void 0:u.length)||0)},t.$emit("lazy-load",t.lazyLoadState)})},calculateAutoSize:function(){var t=this;this.autoSize&&!this.d_loading&&Promise.resolve().then(function(){if(t.content){var i=t.isBoth(),n=t.isHorizontal(),o=t.isVertical();t.content.style.minHeight=t.content.style.minWidth="auto",t.content.style.position="relative",t.element.style.contain="none";var s=[G(t.element),j(t.element)],l=s[0],r=s[1];(i||n)&&(t.element.style.width=l<t.defaultWidth?l+"px":t.scrollWidth||t.defaultWidth+"px"),(i||o)&&(t.element.style.height=r<t.defaultHeight?r+"px":t.scrollHeight||t.defaultHeight+"px"),t.content.style.minHeight=t.content.style.minWidth="",t.content.style.position="",t.element.style.contain=""}})},getLast:function(){var t,i,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,o=arguments.length>1?arguments[1]:void 0;return this.items?Math.min(o?((t=this.columns||this.items[0])===null||t===void 0?void 0:t.length)||0:((i=this.items)===null||i===void 0?void 0:i.length)||0,n):0},getContentPosition:function(){if(this.content){var t=getComputedStyle(this.content),i=parseFloat(t.paddingLeft)+Math.max(parseFloat(t.left)||0,0),n=parseFloat(t.paddingRight)+Math.max(parseFloat(t.right)||0,0),o=parseFloat(t.paddingTop)+Math.max(parseFloat(t.top)||0,0),s=parseFloat(t.paddingBottom)+Math.max(parseFloat(t.bottom)||0,0);return{left:i,right:n,top:o,bottom:s,x:i+n,y:o+s}}return{left:0,right:0,top:0,bottom:0,x:0,y:0}},setSize:function(){var t=this;if(this.element){var i=this.isBoth(),n=this.isHorizontal(),o=this.element.parentElement,s=this.scrollWidth||"".concat(this.element.offsetWidth||o.offsetWidth,"px"),l=this.scrollHeight||"".concat(this.element.offsetHeight||o.offsetHeight,"px"),r=function(u,d){return t.element.style[u]=d};i||n?(r("height",l),r("width",s)):r("height",l)}},setSpacerSize:function(){var t=this,i=this.items;if(i){var n=this.isBoth(),o=this.isHorizontal(),s=this.getContentPosition(),l=function(a,u,d){var c=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0;return t.spacerStyle=W(W({},t.spacerStyle),Ft({},"".concat(a),(u||[]).length*d+c+"px"))};n?(l("height",i,this.itemSize[0],s.y),l("width",this.columns||i[1],this.itemSize[1],s.x)):o?l("width",this.columns||i,this.itemSize,s.x):l("height",i,this.itemSize,s.y)}},setContentPosition:function(t){var i=this;if(this.content&&!this.appendOnly){var n=this.isBoth(),o=this.isHorizontal(),s=t?t.first:this.first,l=function(d,c){return d*c},r=function(){var d=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0,c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return i.contentStyle=W(W({},i.contentStyle),{transform:"translate3d(".concat(d,"px, ").concat(c,"px, 0)")})};if(n)r(l(s.cols,this.itemSize[1]),l(s.rows,this.itemSize[0]));else{var a=l(s,this.itemSize);o?r(a,0):r(0,a)}}},onScrollPositionChange:function(t){var i=this,n=t.target,o=this.isBoth(),s=this.isHorizontal(),l=this.getContentPosition(),r=function(S,k){return S?S>k?S-k:S:0},a=function(S,k){return Math.floor(S/(k||S))},u=function(S,k,N,J,L,K){return S<=L?L:K?N-J-L:k+L-1},d=function(S,k,N,J,L,K,Q,Ct){if(S<=K)return 0;var it=Math.max(0,Q?S<k?N:S-K:S>k?N:S-2*K),at=i.getLast(it,Ct);return it>at?at-L:it},c=function(S,k,N,J,L,K){var Q=k+J+2*L;return S>=L&&(Q+=L+1),i.getLast(Q,K)},b=r(n.scrollTop,l.top),F=r(n.scrollLeft,l.left),p=o?{rows:0,cols:0}:0,I=this.last,C=!1,z=this.lastScrollPos;if(o){var g=this.lastScrollPos.top<=b,V=this.lastScrollPos.left<=F;if(!this.appendOnly||this.appendOnly&&(g||V)){var y={rows:a(b,this.itemSize[0]),cols:a(F,this.itemSize[1])},m={rows:u(y.rows,this.first.rows,this.last.rows,this.numItemsInViewport.rows,this.d_numToleratedItems[0],g),cols:u(y.cols,this.first.cols,this.last.cols,this.numItemsInViewport.cols,this.d_numToleratedItems[1],V)};p={rows:d(y.rows,m.rows,this.first.rows,this.last.rows,this.numItemsInViewport.rows,this.d_numToleratedItems[0],g),cols:d(y.cols,m.cols,this.first.cols,this.last.cols,this.numItemsInViewport.cols,this.d_numToleratedItems[1],V,!0)},I={rows:c(y.rows,p.rows,this.last.rows,this.numItemsInViewport.rows,this.d_numToleratedItems[0]),cols:c(y.cols,p.cols,this.last.cols,this.numItemsInViewport.cols,this.d_numToleratedItems[1],!0)},C=p.rows!==this.first.rows||I.rows!==this.last.rows||p.cols!==this.first.cols||I.cols!==this.last.cols||this.isRangeChanged,z={top:b,left:F}}}else{var O=s?F:b,$=this.lastScrollPos<=O;if(!this.appendOnly||this.appendOnly&&$){var x=a(O,this.itemSize),B=u(x,this.first,this.last,this.numItemsInViewport,this.d_numToleratedItems,$);p=d(x,B,this.first,this.last,this.numItemsInViewport,this.d_numToleratedItems,$),I=c(x,p,this.last,this.numItemsInViewport,this.d_numToleratedItems),C=p!==this.first||I!==this.last||this.isRangeChanged,z=O}}return{first:p,last:I,isRangeChanged:C,scrollPos:z}},onScrollChange:function(t){var i=this.onScrollPositionChange(t),n=i.first,o=i.last,s=i.isRangeChanged,l=i.scrollPos;if(s){var r={first:n,last:o};if(this.setContentPosition(r),this.first=n,this.last=o,this.lastScrollPos=l,this.$emit("scroll-index-change",r),this.lazy&&this.isPageChanged(n)){var a,u,d={first:this.step?Math.min(this.getPageByFirst(n)*this.step,(((a=this.items)===null||a===void 0?void 0:a.length)||0)-this.step):n,last:Math.min(this.step?(this.getPageByFirst(n)+1)*this.step:o,((u=this.items)===null||u===void 0?void 0:u.length)||0)},c=this.lazyLoadState.first!==d.first||this.lazyLoadState.last!==d.last;c&&this.$emit("lazy-load",d),this.lazyLoadState=d}}},onScroll:function(t){var i=this;if(this.$emit("scroll",t),this.delay){if(this.scrollTimeout&&clearTimeout(this.scrollTimeout),this.isPageChanged()){if(!this.d_loading&&this.showLoader){var n=this.onScrollPositionChange(t),o=n.isRangeChanged,s=o||(this.step?this.isPageChanged():!1);s&&(this.d_loading=!0)}this.scrollTimeout=setTimeout(function(){i.onScrollChange(t),i.d_loading&&i.showLoader&&(!i.lazy||i.loading===void 0)&&(i.d_loading=!1,i.page=i.getPageByFirst())},this.delay)}}else this.onScrollChange(t)},onResize:function(){var t=this;this.resizeTimeout&&clearTimeout(this.resizeTimeout),this.resizeTimeout=setTimeout(function(){if(dt(t.element)){var i=t.isBoth(),n=t.isVertical(),o=t.isHorizontal(),s=[G(t.element),j(t.element)],l=s[0],r=s[1],a=l!==t.defaultWidth,u=r!==t.defaultHeight,d=i?a||u:o?a:n?u:!1;d&&(t.d_numToleratedItems=t.numToleratedItems,t.defaultWidth=l,t.defaultHeight=r,t.defaultContentWidth=G(t.content),t.defaultContentHeight=j(t.content),t.init())}},this.resizeDelay)},bindResizeListener:function(){var t=this;this.resizeListener||(this.resizeListener=this.onResize.bind(this),window.addEventListener("resize",this.resizeListener),window.addEventListener("orientationchange",this.resizeListener),this.resizeObserver=new ResizeObserver(function(){t.onResize()}),this.resizeObserver.observe(this.element))},unbindResizeListener:function(){this.resizeListener&&(window.removeEventListener("resize",this.resizeListener),window.removeEventListener("orientationchange",this.resizeListener),this.resizeListener=null),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null)},getOptions:function(t){var i=(this.items||[]).length,n=this.isBoth()?this.first.rows+t:this.first+t;return{index:n,count:i,first:n===0,last:n===i-1,even:n%2===0,odd:n%2!==0}},getLoaderOptions:function(t,i){var n=this.loaderArr.length;return W({index:t,count:n,first:t===0,last:t===n-1,even:t%2===0,odd:t%2!==0},i)},getPageByFirst:function(t){return Math.floor(((t!=null?t:this.first)+this.d_numToleratedItems*4)/(this.step||1))},isPageChanged:function(t){return this.step&&!this.lazy?this.page!==this.getPageByFirst(t!=null?t:this.first):!0},setContentEl:function(t){this.content=t||this.content||bt(this.element,'[data-pc-section="content"]')},elementRef:function(t){this.element=t},contentRef:function(t){this.content=t}},computed:{containerClass:function(){return["p-virtualscroller",this.class,{"p-virtualscroller-inline":this.inline,"p-virtualscroller-both p-both-scroll":this.isBoth(),"p-virtualscroller-horizontal p-horizontal-scroll":this.isHorizontal()}]},contentClass:function(){return["p-virtualscroller-content",{"p-virtualscroller-loading":this.d_loading}]},loaderClass:function(){return["p-virtualscroller-loader",{"p-virtualscroller-loader-mask":!this.$slots.loader}]},loadedItems:function(){var t=this;return this.items&&!this.d_loading?this.isBoth()?this.items.slice(this.appendOnly?0:this.first.rows,this.last.rows).map(function(i){return t.columns?i:i.slice(t.appendOnly?0:t.first.cols,t.last.cols)}):this.isHorizontal()&&this.columns?this.items:this.items.slice(this.appendOnly?0:this.first,this.last):[]},loadedRows:function(){return this.d_loading?this.loaderDisabled?this.loaderArr:[]:this.loadedItems},loadedColumns:function(){if(this.columns){var t=this.isBoth(),i=this.isHorizontal();if(t||i)return this.d_loading&&this.loaderDisabled?t?this.loaderArr[0]:this.loaderArr:this.columns.slice(t?this.first.cols:this.first,t?this.last.cols:this.last)}return this.columns}},components:{SpinnerIcon:$t}},de=["tabindex"];function ue(e,t,i,n,o,s){var l=T("SpinnerIcon");return e.disabled?(f(),v(E,{key:1},[w(e.$slots,"default"),w(e.$slots,"content",{items:e.items,rows:e.items,columns:s.loadedColumns})],64)):(f(),v("div",h({key:0,ref:s.elementRef,class:s.containerClass,tabindex:e.tabindex,style:e.style,onScroll:t[0]||(t[0]=function(){return s.onScroll&&s.onScroll.apply(s,arguments)})},e.ptmi("root")),[w(e.$slots,"content",{styleClass:s.contentClass,items:s.loadedItems,getItemOptions:s.getOptions,loading:o.d_loading,getLoaderOptions:s.getLoaderOptions,itemSize:e.itemSize,rows:s.loadedRows,columns:s.loadedColumns,contentRef:s.contentRef,spacerStyle:o.spacerStyle,contentStyle:o.contentStyle,vertical:s.isVertical(),horizontal:s.isHorizontal(),both:s.isBoth()},function(){return[M("div",h({ref:s.contentRef,class:s.contentClass,style:o.contentStyle},e.ptm("content")),[(f(!0),v(E,null,lt(s.loadedItems,function(r,a){return w(e.$slots,"item",{key:a,item:r,options:s.getOptions(a)})}),128))],16)]}),e.showSpacer?(f(),v("div",h({key:0,class:"p-virtualscroller-spacer",style:o.spacerStyle},e.ptm("spacer")),null,16)):P("",!0),!e.loaderDisabled&&e.showLoader&&o.d_loading?(f(),v("div",h({key:1,class:s.loaderClass},e.ptm("loader")),[e.$slots&&e.$slots.loader?(f(!0),v(E,{key:0},lt(o.loaderArr,function(r,a){return w(e.$slots,"loader",{key:a,options:s.getLoaderOptions(a,s.isBoth()&&{numCols:e.d_numItemsInViewport.cols})})}),128)):P("",!0),w(e.$slots,"loadingicon",{},function(){return[U(l,h({spin:"",class:"p-virtualscroller-loading-icon"},e.ptm("loadingIcon")),null,16)]})],16)):P("",!0)],16,de))}zt.render=ue;var ce=`
    .p-listbox {
        display: block;
        background: dt('listbox.background');
        color: dt('listbox.color');
        border: 1px solid dt('listbox.border.color');
        border-radius: dt('listbox.border.radius');
        transition:
            background dt('listbox.transition.duration'),
            color dt('listbox.transition.duration'),
            border-color dt('listbox.transition.duration'),
            box-shadow dt('listbox.transition.duration'),
            outline-color dt('listbox.transition.duration');
        outline-color: transparent;
        box-shadow: dt('listbox.shadow');
    }

    .p-listbox.p-disabled {
        opacity: 1;
        background: dt('listbox.disabled.background');
        color: dt('listbox.disabled.color');
    }

    .p-listbox.p-disabled .p-listbox-option {
        color: dt('listbox.disabled.color');
    }

    .p-listbox.p-invalid {
        border-color: dt('listbox.invalid.border.color');
    }

    .p-listbox-header {
        padding: dt('listbox.list.header.padding');
    }

    .p-listbox-filter {
        width: 100%;
    }

    .p-listbox-list-container {
        overflow: auto;
    }

    .p-listbox-list {
        list-style-type: none;
        margin: 0;
        padding: dt('listbox.list.padding');
        outline: 0 none;
        display: flex;
        flex-direction: column;
        gap: dt('listbox.list.gap');
    }

    .p-listbox-option {
        display: flex;
        align-items: center;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        padding: dt('listbox.option.padding');
        border: 0 none;
        border-radius: dt('listbox.option.border.radius');
        color: dt('listbox.option.color');
        transition:
            background dt('listbox.transition.duration'),
            color dt('listbox.transition.duration'),
            border-color dt('listbox.transition.duration'),
            box-shadow dt('listbox.transition.duration'),
            outline-color dt('listbox.transition.duration');
    }

    .p-listbox-striped li:nth-child(even of .p-listbox-option) {
        background: dt('listbox.option.striped.background');
    }

    .p-listbox .p-listbox-list .p-listbox-option.p-listbox-option-selected {
        background: dt('listbox.option.selected.background');
        color: dt('listbox.option.selected.color');
    }

    .p-listbox:not(.p-disabled) .p-listbox-option.p-listbox-option-selected.p-focus {
        background: dt('listbox.option.selected.focus.background');
        color: dt('listbox.option.selected.focus.color');
    }

    .p-listbox:not(.p-disabled) .p-listbox-option:not(.p-listbox-option-selected):not(.p-disabled).p-focus {
        background: dt('listbox.option.focus.background');
        color: dt('listbox.option.focus.color');
    }

    .p-listbox:not(.p-disabled) .p-listbox-option:not(.p-listbox-option-selected):not(.p-disabled):hover {
        background: dt('listbox.option.focus.background');
        color: dt('listbox.option.focus.color');
    }

    .p-listbox-option-blank-icon {
        flex-shrink: 0;
    }

    .p-listbox-option-check-icon {
        position: relative;
        flex-shrink: 0;
        margin-inline-start: dt('listbox.checkmark.gutter.start');
        margin-inline-end: dt('listbox.checkmark.gutter.end');
        color: dt('listbox.checkmark.color');
    }

    .p-listbox-option-group {
        margin: 0;
        padding: dt('listbox.option.group.padding');
        color: dt('listbox.option.group.color');
        background: dt('listbox.option.group.background');
        font-weight: dt('listbox.option.group.font.weight');
    }

    .p-listbox-empty-message {
        padding: dt('listbox.empty.message.padding');
    }

    .p-listbox-fluid {
        width: 100%;
    }
`,he={root:function(t){var i=t.instance,n=t.props;return["p-listbox p-component",{"p-listbox-striped":n.striped,"p-disabled":n.disabled,"p-listbox-fluid":n.fluid,"p-invalid":i.$invalid}]},header:"p-listbox-header",pcFilter:"p-listbox-filter",listContainer:"p-listbox-list-container",list:"p-listbox-list",optionGroup:"p-listbox-option-group",option:function(t){var i=t.instance,n=t.props,o=t.option,s=t.index,l=t.getItemOptions;return["p-listbox-option",{"p-listbox-option-selected":i.isSelected(o)&&n.highlightOnSelect,"p-focus":i.focusedOptionIndex===i.getOptionIndex(s,l),"p-disabled":i.isOptionDisabled(o)}]},optionCheckIcon:"p-listbox-option-check-icon",optionBlankIcon:"p-listbox-option-blank-icon",emptyMessage:"p-listbox-empty-message"},pe=Z.extend({name:"listbox",style:ce,classes:he}),fe={name:"BaseListbox",extends:St,props:{options:Array,optionLabel:null,optionValue:null,optionDisabled:null,optionGroupLabel:null,optionGroupChildren:null,listStyle:null,scrollHeight:{type:String,default:"14rem"},dataKey:null,multiple:{type:Boolean,default:!1},metaKeySelection:{type:Boolean,default:!1},filter:Boolean,filterPlaceholder:String,filterLocale:String,filterMatchMode:{type:String,default:"contains"},filterFields:{type:Array,default:null},virtualScrollerOptions:{type:Object,default:null},autoOptionFocus:{type:Boolean,default:!0},selectOnFocus:{type:Boolean,default:!1},focusOnHover:{type:Boolean,default:!0},highlightOnSelect:{type:Boolean,default:!0},checkmark:{type:Boolean,default:!1},filterMessage:{type:String,default:null},selectionMessage:{type:String,default:null},emptySelectionMessage:{type:String,default:null},emptyFilterMessage:{type:String,default:null},emptyMessage:{type:String,default:null},filterIcon:{type:String,default:void 0},striped:{type:Boolean,default:!1},tabindex:{type:Number,default:0},fluid:{type:Boolean,default:null},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:pe,provide:function(){return{$pcListbox:this,$parentInstance:this}}};function ot(e){return be(e)||ve(e)||ge(e)||me()}function me(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ge(e,t){if(e){if(typeof e=="string")return rt(e,t);var i={}.toString.call(e).slice(8,-1);return i==="Object"&&e.constructor&&(i=e.constructor.name),i==="Map"||i==="Set"?Array.from(e):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?rt(e,t):void 0}}function ve(e){if(typeof Symbol!="undefined"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function be(e){if(Array.isArray(e))return rt(e)}function rt(e,t){(t==null||t>e.length)&&(t=e.length);for(var i=0,n=Array(t);i<t;i++)n[i]=e[i];return n}var ye={name:"Listbox",extends:fe,inheritAttrs:!1,emits:["change","focus","blur","filter","item-dblclick","option-dblclick"],list:null,virtualScroller:null,optionTouched:!1,startRangeIndex:-1,searchTimeout:null,searchValue:"",data:function(){return{filterValue:null,focused:!1,focusedOptionIndex:-1}},watch:{options:function(){this.autoUpdateModel()}},mounted:function(){this.autoUpdateModel()},methods:{getOptionIndex:function(t,i){return this.virtualScrollerDisabled?t:i&&i(t).index},getOptionLabel:function(t){return this.optionLabel?D(t,this.optionLabel):typeof t=="string"?t:null},getOptionValue:function(t){return this.optionValue?D(t,this.optionValue):t},getOptionRenderKey:function(t,i){return(this.dataKey?D(t,this.dataKey):this.getOptionLabel(t))+"_"+i},getPTOptions:function(t,i,n,o){return this.ptm(o,{context:{selected:this.isSelected(t),focused:this.focusedOptionIndex===this.getOptionIndex(n,i),disabled:this.isOptionDisabled(t)}})},isOptionDisabled:function(t){return this.optionDisabled?D(t,this.optionDisabled):!1},isOptionGroup:function(t){return this.optionGroupLabel&&t.optionGroup&&t.group},getOptionGroupLabel:function(t){return D(t,this.optionGroupLabel)},getOptionGroupChildren:function(t){return D(t,this.optionGroupChildren)},getAriaPosInset:function(t){var i=this;return(this.optionGroupLabel?t-this.visibleOptions.slice(0,t).filter(function(n){return i.isOptionGroup(n)}).length:t)+1},onFirstHiddenFocus:function(){nt(this.list);var t=ht(this.$el,':not([data-p-hidden-focusable="true"])');this.$refs.lastHiddenFocusableElement.tabIndex=Mt(t)?void 0:-1,this.$refs.firstHiddenFocusableElement.tabIndex=-1},onLastHiddenFocus:function(t){var i=t.relatedTarget;if(i===this.list){var n=ht(this.$el,':not([data-p-hidden-focusable="true"])');nt(n),this.$refs.firstHiddenFocusableElement.tabIndex=void 0}else nt(this.$refs.firstHiddenFocusableElement);this.$refs.lastHiddenFocusableElement.tabIndex=-1},onFocusout:function(t){!this.$el.contains(t.relatedTarget)&&this.$refs.lastHiddenFocusableElement&&this.$refs.firstHiddenFocusableElement&&(this.$refs.lastHiddenFocusableElement.tabIndex=this.$refs.firstHiddenFocusableElement.tabIndex=void 0)},onListFocus:function(t){this.focused=!0,this.focusedOptionIndex=this.focusedOptionIndex!==-1?this.focusedOptionIndex:this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.findSelectedOptionIndex(),this.autoUpdateModel(),this.scrollInView(this.focusedOptionIndex),this.$emit("focus",t)},onListBlur:function(t){this.focused=!1,this.focusedOptionIndex=this.startRangeIndex=-1,this.searchValue="",this.$emit("blur",t)},onListKeyDown:function(t){var i=this,n=t.metaKey||t.ctrlKey;switch(t.code){case"ArrowDown":this.onArrowDownKey(t);break;case"ArrowUp":this.onArrowUpKey(t);break;case"Home":this.onHomeKey(t);break;case"End":this.onEndKey(t);break;case"PageDown":this.onPageDownKey(t);break;case"PageUp":this.onPageUpKey(t);break;case"Enter":case"NumpadEnter":case"Space":this.onSpaceKey(t);break;case"Tab":break;case"ShiftLeft":case"ShiftRight":this.onShiftKey(t);break;default:if(this.multiple&&t.code==="KeyA"&&n){var o=this.visibleOptions.filter(function(s){return i.isValidOption(s)}).map(function(s){return i.getOptionValue(s)});this.updateModel(t,o),t.preventDefault();break}!n&&Vt(t.key)&&(this.searchOptions(t,t.key),t.preventDefault());break}},onOptionSelect:function(t,i){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:-1;this.disabled||this.isOptionDisabled(i)||(this.multiple?this.onOptionSelectMultiple(t,i):this.onOptionSelectSingle(t,i),this.optionTouched=!1,n!==-1&&(this.focusedOptionIndex=n))},onOptionMouseDown:function(t,i){this.changeFocusedOptionIndex(t,i)},onOptionMouseMove:function(t,i){this.focusOnHover&&this.focused&&this.changeFocusedOptionIndex(t,i)},onOptionTouchEnd:function(){this.disabled||(this.optionTouched=!0)},onOptionDblClick:function(t,i){this.$emit("item-dblclick",{originalEvent:t,value:i}),this.$emit("option-dblclick",{originalEvent:t,value:i})},onOptionSelectSingle:function(t,i){var n=this.isSelected(i),o=!1,s=null,l=this.optionTouched?!1:this.metaKeySelection,r=this.getOptionValue(i)!==""?this.getOptionValue(i):this.getOptionLabel(i);if(l){var a=t&&(t.metaKey||t.ctrlKey);n?a&&(s=null,o=!0):(s=r,o=!0)}else s=n?null:r,o=!0;o&&this.updateModel(t,s)},onOptionSelectMultiple:function(t,i){var n=this.isSelected(i),o=null,s=this.optionTouched?!1:this.metaKeySelection,l=this.getOptionValue(i)!==""?this.getOptionValue(i):this.getOptionLabel(i);if(s){var r=t.metaKey||t.ctrlKey;n?o=r?this.removeOption(i):[l]:(o=r?this.d_value||[]:[],o=[].concat(ot(o),[l]))}else o=n?this.removeOption(i):[].concat(ot(this.d_value||[]),[l]);this.updateModel(t,o)},onOptionSelectRange:function(t){var i=this,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:-1;if(n===-1&&(n=this.findNearestSelectedOptionIndex(o,!0)),o===-1&&(o=this.findNearestSelectedOptionIndex(n)),n!==-1&&o!==-1){var s=Math.min(n,o),l=Math.max(n,o),r=this.visibleOptions.slice(s,l+1).filter(function(a){return i.isValidOption(a)}).map(function(a){return i.getOptionValue(a)});this.updateModel(t,r)}},onFilterChange:function(t){this.$emit("filter",{originalEvent:t,value:t.target.value,filterValue:this.visibleOptions}),this.focusedOptionIndex=this.startRangeIndex=-1},onFilterBlur:function(){this.focusedOptionIndex=this.startRangeIndex=-1},onFilterKeyDown:function(t){switch(t.code){case"ArrowDown":this.onArrowDownKey(t);break;case"ArrowUp":this.onArrowUpKey(t);break;case"ArrowLeft":case"ArrowRight":this.onArrowLeftKey(t,!0);break;case"Home":this.onHomeKey(t,!0);break;case"End":this.onEndKey(t,!0);break;case"Enter":case"NumpadEnter":this.onEnterKey(t);break;case"ShiftLeft":case"ShiftRight":this.onShiftKey(t);break}},onArrowDownKey:function(t){var i=this.focusedOptionIndex!==-1?this.findNextOptionIndex(this.focusedOptionIndex):this.findFirstFocusedOptionIndex();this.multiple&&t.shiftKey&&this.onOptionSelectRange(t,this.startRangeIndex,i),this.changeFocusedOptionIndex(t,i),t.preventDefault()},onArrowUpKey:function(t){var i=this.focusedOptionIndex!==-1?this.findPrevOptionIndex(this.focusedOptionIndex):this.findLastFocusedOptionIndex();this.multiple&&t.shiftKey&&this.onOptionSelectRange(t,i,this.startRangeIndex),this.changeFocusedOptionIndex(t,i),t.preventDefault()},onArrowLeftKey:function(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;i&&(this.focusedOptionIndex=-1)},onHomeKey:function(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(i){var n=t.currentTarget;t.shiftKey?n.setSelectionRange(0,t.target.selectionStart):(n.setSelectionRange(0,0),this.focusedOptionIndex=-1)}else{var o=t.metaKey||t.ctrlKey,s=this.findFirstOptionIndex();this.multiple&&t.shiftKey&&o&&this.onOptionSelectRange(t,s,this.startRangeIndex),this.changeFocusedOptionIndex(t,s)}t.preventDefault()},onEndKey:function(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(i){var n=t.currentTarget;if(t.shiftKey)n.setSelectionRange(t.target.selectionStart,n.value.length);else{var o=n.value.length;n.setSelectionRange(o,o),this.focusedOptionIndex=-1}}else{var s=t.metaKey||t.ctrlKey,l=this.findLastOptionIndex();this.multiple&&t.shiftKey&&s&&this.onOptionSelectRange(t,this.startRangeIndex,l),this.changeFocusedOptionIndex(t,l)}t.preventDefault()},onPageUpKey:function(t){this.scrollInView(0),t.preventDefault()},onPageDownKey:function(t){this.scrollInView(this.visibleOptions.length-1),t.preventDefault()},onEnterKey:function(t){this.focusedOptionIndex!==-1&&(this.multiple&&t.shiftKey?this.onOptionSelectRange(t,this.focusedOptionIndex):this.onOptionSelect(t,this.visibleOptions[this.focusedOptionIndex]))},onSpaceKey:function(t){t.preventDefault(),this.onEnterKey(t)},onShiftKey:function(){this.startRangeIndex=this.focusedOptionIndex},isOptionMatched:function(t){var i;return this.isValidOption(t)&&typeof this.getOptionLabel(t)=="string"&&((i=this.getOptionLabel(t))===null||i===void 0?void 0:i.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale)))},isValidOption:function(t){return A(t)&&!(this.isOptionDisabled(t)||this.isOptionGroup(t))},isValidSelectedOption:function(t){return this.isValidOption(t)&&this.isSelected(t)},isEquals:function(t,i){return ct(t,i,this.equalityKey)},isSelected:function(t){var i=this,n=this.getOptionValue(t)!==""?this.getOptionValue(t):this.getOptionLabel(t);return this.multiple?(this.d_value||[]).some(function(o){return i.isEquals(o,n)}):this.isEquals(this.d_value,n)},findFirstOptionIndex:function(){var t=this;return this.visibleOptions.findIndex(function(i){return t.isValidOption(i)})},findLastOptionIndex:function(){var t=this;return X(this.visibleOptions,function(i){return t.isValidOption(i)})},findNextOptionIndex:function(t){var i=this,n=t<this.visibleOptions.length-1?this.visibleOptions.slice(t+1).findIndex(function(o){return i.isValidOption(o)}):-1;return n>-1?n+t+1:t},findPrevOptionIndex:function(t){var i=this,n=t>0?X(this.visibleOptions.slice(0,t),function(o){return i.isValidOption(o)}):-1;return n>-1?n:t},findSelectedOptionIndex:function(){var t=this;if(this.$filled)if(this.multiple){for(var i=function(){var l=t.d_value[o],r=t.visibleOptions.findIndex(function(a){return t.isValidSelectedOption(a)&&t.isEquals(l,t.getOptionValue(a))});if(r>-1)return{v:r}},n,o=this.d_value.length-1;o>=0;o--)if(n=i(),n)return n.v}else return this.visibleOptions.findIndex(function(s){return t.isValidSelectedOption(s)});return-1},findFirstSelectedOptionIndex:function(){var t=this;return this.$filled?this.visibleOptions.findIndex(function(i){return t.isValidSelectedOption(i)}):-1},findLastSelectedOptionIndex:function(){var t=this;return this.$filled?X(this.visibleOptions,function(i){return t.isValidSelectedOption(i)}):-1},findNextSelectedOptionIndex:function(t){var i=this,n=this.$filled&&t<this.visibleOptions.length-1?this.visibleOptions.slice(t+1).findIndex(function(o){return i.isValidSelectedOption(o)}):-1;return n>-1?n+t+1:-1},findPrevSelectedOptionIndex:function(t){var i=this,n=this.$filled&&t>0?X(this.visibleOptions.slice(0,t),function(o){return i.isValidSelectedOption(o)}):-1;return n>-1?n:-1},findNearestSelectedOptionIndex:function(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,n=-1;return this.$filled&&(i?(n=this.findPrevSelectedOptionIndex(t),n=n===-1?this.findNextSelectedOptionIndex(t):n):(n=this.findNextSelectedOptionIndex(t),n=n===-1?this.findPrevSelectedOptionIndex(t):n)),n>-1?n:t},findFirstFocusedOptionIndex:function(){var t=this.findFirstSelectedOptionIndex();return t<0?this.findFirstOptionIndex():t},findLastFocusedOptionIndex:function(){var t=this.findLastSelectedOptionIndex();return t<0?this.findLastOptionIndex():t},searchOptions:function(t,i){var n=this;this.searchValue=(this.searchValue||"")+i;var o=-1;A(this.searchValue)&&(this.focusedOptionIndex!==-1?(o=this.visibleOptions.slice(this.focusedOptionIndex).findIndex(function(s){return n.isOptionMatched(s)}),o=o===-1?this.visibleOptions.slice(0,this.focusedOptionIndex).findIndex(function(s){return n.isOptionMatched(s)}):o+this.focusedOptionIndex):o=this.visibleOptions.findIndex(function(s){return n.isOptionMatched(s)}),o===-1&&this.focusedOptionIndex===-1&&(o=this.findFirstFocusedOptionIndex()),o!==-1&&this.changeFocusedOptionIndex(t,o)),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(function(){n.searchValue="",n.searchTimeout=null},500)},removeOption:function(t){var i=this;return this.d_value.filter(function(n){return!ct(n,i.getOptionValue(t),i.equalityKey)})},changeFocusedOptionIndex:function(t,i){this.focusedOptionIndex!==i&&(this.focusedOptionIndex=i,this.scrollInView(),this.selectOnFocus&&!this.multiple&&this.onOptionSelect(t,this.visibleOptions[i]))},scrollInView:function(){var t=this,i=arguments.length>0&&arguments[0]!==void 0?arguments[0]:-1;this.$nextTick(function(){var n=i!==-1?"".concat(t.$id,"_").concat(i):t.focusedOptionId,o=bt(t.list,'li[id="'.concat(n,'"]'));o?o.scrollIntoView&&o.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"}):t.virtualScrollerDisabled||t.virtualScroller&&t.virtualScroller.scrollToIndex(i!==-1?i:t.focusedOptionIndex)})},autoUpdateModel:function(){this.selectOnFocus&&this.autoOptionFocus&&!this.$filled&&!this.multiple&&this.focused&&(this.focusedOptionIndex=this.findFirstFocusedOptionIndex(),this.onOptionSelect(null,this.visibleOptions[this.focusedOptionIndex]))},updateModel:function(t,i){this.writeValue(i,t),this.$emit("change",{originalEvent:t,value:i})},listRef:function(t,i){this.list=t,i&&i(t)},virtualScrollerRef:function(t){this.virtualScroller=t}},computed:{optionsListFlat:function(){return this.filterValue?ut.filter(this.options,this.searchFields,this.filterValue,this.filterMatchMode,this.filterLocale):this.options},optionsListGroup:function(){var t=this,i=[];return(this.options||[]).forEach(function(n){var o=t.getOptionGroupChildren(n)||[],s=t.filterValue?ut.filter(o,t.searchFields,t.filterValue,t.filterMatchMode,t.filterLocale):o;s!=null&&s.length&&i.push.apply(i,[{optionGroup:n,group:!0}].concat(ot(s)))}),i},visibleOptions:function(){return this.optionGroupLabel?this.optionsListGroup:this.optionsListFlat},hasSelectedOption:function(){return A(this.d_value)},equalityKey:function(){return this.optionValue?null:this.dataKey},searchFields:function(){return this.filterFields||[this.optionLabel]},filterResultMessageText:function(){return A(this.visibleOptions)?this.filterMessageText.replaceAll("{0}",this.visibleOptions.length):this.emptyFilterMessageText},filterMessageText:function(){return this.filterMessage||this.$primevue.config.locale.searchMessage||""},emptyFilterMessageText:function(){return this.emptyFilterMessage||this.$primevue.config.locale.emptySearchMessage||this.$primevue.config.locale.emptyFilterMessage||""},emptyMessageText:function(){return this.emptyMessage||this.$primevue.config.locale.emptyMessage||""},selectionMessageText:function(){return this.selectionMessage||this.$primevue.config.locale.selectionMessage||""},emptySelectionMessageText:function(){return this.emptySelectionMessage||this.$primevue.config.locale.emptySelectionMessage||""},selectedMessageText:function(){return this.$filled?this.selectionMessageText.replaceAll("{0}",this.multiple?this.d_value.length:"1"):this.emptySelectionMessageText},focusedOptionId:function(){return this.focusedOptionIndex!==-1?"".concat(this.$id,"_").concat(this.focusedOptionIndex):null},ariaSetSize:function(){var t=this;return this.visibleOptions.filter(function(i){return!t.isOptionGroup(i)}).length},virtualScrollerDisabled:function(){return!this.virtualScrollerOptions},containerDataP:function(){return vt({invalid:this.$invalid,disabled:this.disabled})}},directives:{ripple:Lt},components:{InputText:wt,VirtualScroller:zt,InputIcon:xt,IconField:It,SearchIcon:Ot,CheckIcon:kt,BlankIcon:yt}},Oe=["id","data-p"],Ie=["tabindex"],xe=["id","aria-multiselectable","aria-label","aria-labelledby","aria-activedescendant","aria-disabled"],Se=["id"],we=["id","aria-label","aria-selected","aria-disabled","aria-setsize","aria-posinset","onClick","onMousedown","onMousemove","onDblclick","data-p-selected","data-p-focused","data-p-disabled"],Fe=["tabindex"];function ze(e,t,i,n,o,s){var l=T("InputText"),r=T("SearchIcon"),a=T("InputIcon"),u=T("IconField"),d=T("CheckIcon"),c=T("BlankIcon"),b=T("VirtualScroller"),F=Tt("ripple");return f(),v("div",h({id:e.$id,class:e.cx("root"),onFocusout:t[7]||(t[7]=function(){return s.onFocusout&&s.onFocusout.apply(s,arguments)}),"data-p":s.containerDataP},e.ptmi("root")),[M("span",h({ref:"firstHiddenFocusableElement",role:"presentation","aria-hidden":"true",class:"p-hidden-accessible p-hidden-focusable",tabindex:e.disabled?-1:e.tabindex,onFocus:t[0]||(t[0]=function(){return s.onFirstHiddenFocus&&s.onFirstHiddenFocus.apply(s,arguments)})},e.ptm("hiddenFirstFocusableEl"),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16,Ie),e.$slots.header?(f(),v("div",{key:0,class:pt(e.cx("header"))},[w(e.$slots,"header",{value:e.d_value,options:s.visibleOptions})],2)):P("",!0),e.filter?(f(),v("div",h({key:1,class:e.cx("header")},e.ptm("header")),[U(u,{unstyled:e.unstyled,pt:e.ptm("pcFilterContainer")},{default:Y(function(){return[U(l,{modelValue:o.filterValue,"onUpdate:modelValue":t[1]||(t[1]=function(p){return o.filterValue=p}),type:"text",class:pt(e.cx("pcFilter")),placeholder:e.filterPlaceholder,role:"searchbox",autocomplete:"off",disabled:e.disabled,unstyled:e.unstyled,"aria-owns":e.$id+"_list","aria-activedescendant":s.focusedOptionId,tabindex:!e.disabled&&!o.focused?e.tabindex:-1,onInput:s.onFilterChange,onBlur:s.onFilterBlur,onKeydown:s.onFilterKeyDown,pt:e.ptm("pcFilter")},null,8,["modelValue","class","placeholder","disabled","unstyled","aria-owns","aria-activedescendant","tabindex","onInput","onBlur","onKeydown","pt"]),U(a,{unstyled:e.unstyled,pt:e.ptm("pcFilterIconContainer")},{default:Y(function(){return[w(e.$slots,"filtericon",{},function(){return[e.filterIcon?(f(),v("span",h({key:0,class:e.filterIcon},e.ptm("filterIcon")),null,16)):(f(),st(r,Pt(h({key:1},e.ptm("filterIcon"))),null,16))]})]}),_:3},8,["unstyled","pt"])]}),_:3},8,["unstyled","pt"]),M("span",h({role:"status","aria-live":"polite",class:"p-hidden-accessible"},e.ptm("hiddenFilterResult"),{"data-p-hidden-accessible":!0}),R(s.filterResultMessageText),17)],16)):P("",!0),M("div",h({class:e.cx("listContainer"),style:[{"max-height":s.virtualScrollerDisabled?e.scrollHeight:""},e.listStyle]},e.ptm("listContainer")),[U(b,h({ref:s.virtualScrollerRef},e.virtualScrollerOptions,{items:s.visibleOptions,style:[{height:e.scrollHeight},e.listStyle],tabindex:-1,disabled:s.virtualScrollerDisabled,pt:e.ptm("virtualScroller")}),Bt({content:Y(function(p){var I=p.styleClass,C=p.contentRef,z=p.items,g=p.getItemOptions,V=p.contentStyle,y=p.itemSize;return[M("ul",h({ref:function(O){return s.listRef(O,C)},id:e.$id+"_list",class:[e.cx("list"),I],style:V,tabindex:-1,role:"listbox","aria-multiselectable":e.multiple,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-activedescendant":o.focused?s.focusedOptionId:void 0,"aria-disabled":e.disabled,onFocus:t[3]||(t[3]=function(){return s.onListFocus&&s.onListFocus.apply(s,arguments)}),onBlur:t[4]||(t[4]=function(){return s.onListBlur&&s.onListBlur.apply(s,arguments)}),onKeydown:t[5]||(t[5]=function(){return s.onListKeyDown&&s.onListKeyDown.apply(s,arguments)})},e.ptm("list")),[(f(!0),v(E,null,lt(z,function(m,O){return f(),v(E,{key:s.getOptionRenderKey(m,s.getOptionIndex(O,g))},[s.isOptionGroup(m)?(f(),v("li",h({key:0,id:e.$id+"_"+s.getOptionIndex(O,g),style:{height:y?y+"px":void 0},class:e.cx("optionGroup"),role:"option"},{ref_for:!0},e.ptm("optionGroup")),[w(e.$slots,"optiongroup",{option:m.optionGroup,index:s.getOptionIndex(O,g)},function(){return[tt(R(s.getOptionGroupLabel(m.optionGroup)),1)]})],16,Se)):Kt((f(),v("li",h({key:1,id:e.$id+"_"+s.getOptionIndex(O,g),style:{height:y?y+"px":void 0},class:e.cx("option",{option:m,index:O,getItemOptions:g}),role:"option","aria-label":s.getOptionLabel(m),"aria-selected":s.isSelected(m),"aria-disabled":s.isOptionDisabled(m),"aria-setsize":s.ariaSetSize,"aria-posinset":s.getAriaPosInset(s.getOptionIndex(O,g)),onClick:function(x){return s.onOptionSelect(x,m,s.getOptionIndex(O,g))},onMousedown:function(x){return s.onOptionMouseDown(x,s.getOptionIndex(O,g))},onMousemove:function(x){return s.onOptionMouseMove(x,s.getOptionIndex(O,g))},onTouchend:t[2]||(t[2]=function($){return s.onOptionTouchEnd()}),onDblclick:function(x){return s.onOptionDblClick(x,m)}},{ref_for:!0},s.getPTOptions(m,g,O,"option"),{"data-p-selected":!e.checkmark&&s.isSelected(m),"data-p-focused":o.focusedOptionIndex===s.getOptionIndex(O,g),"data-p-disabled":s.isOptionDisabled(m)}),[e.checkmark?(f(),v(E,{key:0},[s.isSelected(m)?(f(),st(d,h({key:0,class:e.cx("optionCheckIcon")},{ref_for:!0},e.ptm("optionCheckIcon")),null,16,["class"])):(f(),st(c,h({key:1,class:e.cx("optionBlankIcon")},{ref_for:!0},e.ptm("optionBlankIcon")),null,16,["class"]))],64)):P("",!0),w(e.$slots,"option",{option:m,selected:s.isSelected(m),index:s.getOptionIndex(O,g)},function(){return[tt(R(s.getOptionLabel(m)),1)]})],16,we)),[[F]])],64)}),128)),o.filterValue&&(!z||z&&z.length===0)?(f(),v("li",h({key:0,class:e.cx("emptyMessage"),role:"option"},e.ptm("emptyMessage")),[w(e.$slots,"emptyfilter",{},function(){return[tt(R(s.emptyFilterMessageText),1)]})],16)):!e.options||e.options&&e.options.length===0?(f(),v("li",h({key:1,class:e.cx("emptyMessage"),role:"option"},e.ptm("emptyMessage")),[w(e.$slots,"empty",{},function(){return[tt(R(s.emptyMessageText),1)]})],16)):P("",!0)],16,xe)]}),_:2},[e.$slots.loader?{name:"loader",fn:Y(function(p){var I=p.options;return[w(e.$slots,"loader",{options:I})]}),key:"0"}:void 0]),1040,["items","style","disabled","pt"])],16),w(e.$slots,"footer",{value:e.d_value,options:s.visibleOptions}),!e.options||e.options&&e.options.length===0?(f(),v("span",h({key:2,role:"status","aria-live":"polite",class:"p-hidden-accessible"},e.ptm("hiddenEmptyMessage"),{"data-p-hidden-accessible":!0}),R(s.emptyMessageText),17)):P("",!0),M("span",h({role:"status","aria-live":"polite",class:"p-hidden-accessible"},e.ptm("hiddenSelectedMessage"),{"data-p-hidden-accessible":!0}),R(s.selectedMessageText),17),M("span",h({ref:"lastHiddenFocusableElement",role:"presentation","aria-hidden":"true",class:"p-hidden-accessible p-hidden-focusable",tabindex:e.disabled?-1:e.tabindex,onFocus:t[6]||(t[6]=function(){return s.onLastHiddenFocus&&s.onLastHiddenFocus.apply(s,arguments)})},e.ptm("hiddenLastFocusableEl"),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16,Fe)],16,Oe)}ye.render=ze;export{ye as s};
