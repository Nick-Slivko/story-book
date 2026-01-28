import{j as s}from"./jsx-runtime-IypCLOjj.js";import{r as T}from"./index-fxF7yw4i.js";const x="_toast_rrjbc_1",S="_slideIn_rrjbc_1",D="_visible_rrjbc_39",C="_hidden_rrjbc_49",I="_slideOut_rrjbc_1",N="_icon_rrjbc_105",V="_message_rrjbc_125",q="_closeButton_rrjbc_135",B="_success_rrjbc_169",E="_error_rrjbc_181",O="_warning_rrjbc_193",P="_info_rrjbc_205",a={toast:x,slideIn:S,visible:D,hidden:C,slideOut:I,icon:N,message:V,closeButton:q,success:B,error:E,warning:O,info:P},p=({id:e=Math.random().toString(36).substr(2,9),message:f,type:o="info",duration:t=5e3,onClose:_,showClose:h=!1})=>{const[b,y]=T.useState(!0);T.useEffect(()=>{if(t&&t>0){const v=setTimeout(()=>{y(!1),_?.()},t);return()=>clearTimeout(v)}},[t,_]);const w=()=>{y(!1),_?.()},j=()=>{switch(o){case"success":return"✓";case"error":return"✕";case"warning":return"⚠";case"info":return"ℹ";default:return"•"}};return s.jsxs("div",{className:`${a.toast} ${a[o]} ${b?a.visible:a.hidden}`,role:"alert","data-testid":`toast-${e}`,children:[s.jsx("span",{className:a.icon,children:j()}),s.jsx("span",{className:a.message,children:f}),h&&s.jsx("button",{className:a.closeButton,onClick:w,"aria-label":"Close toast",children:"✕"})]})};p.displayName="Toast";p.__docgenInfo={description:"",methods:[],displayName:"Toast",props:{id:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"Math.random().toString(36).substr(2, 9)",computed:!0}},message:{required:!0,tsType:{name:"string"},description:""},type:{required:!1,tsType:{name:"union",raw:"'success' | 'error' | 'warning' | 'info'",elements:[{name:"literal",value:"'success'"},{name:"literal",value:"'error'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'info'"}]},description:"",defaultValue:{value:"'info'",computed:!1}},duration:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"5000",computed:!1}},onClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},showClose:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const A={title:"Components/Toast",component:p,parameters:{layout:"centered"},tags:["autodocs"]},r=e=>{const[f,o]=T.useState(!0);return f?s.jsx(p,{...e,onClose:()=>o(!1)}):null},n={args:{type:"success",message:"Operation completed successfully!"},render:e=>s.jsx(r,{...e})},c={args:{type:"error",message:"An error occurred. Please try again."},render:e=>s.jsx(r,{...e})},i={args:{type:"warning",message:"Please review your changes before proceeding."},render:e=>s.jsx(r,{...e})},u={args:{type:"info",message:"Here's some useful information for you."},render:e=>s.jsx(r,{...e})},l={args:{type:"success",message:"Toast with manual close button",showClose:!0},render:e=>s.jsx(r,{...e})},d={args:{type:"info",message:"This toast will close in 2 seconds",duration:2e3},render:e=>s.jsx(r,{...e})},m={args:{type:"warning",message:"This toast will close in 10 seconds",duration:1e4},render:e=>s.jsx(r,{...e})},g={args:{type:"info",message:"This toast won't auto-dismiss",duration:0,showClose:!0},render:e=>s.jsx(r,{...e})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'success',
    message: 'Operation completed successfully!'
  },
  render: args => <ToastDemo {...args} />
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'error',
    message: 'An error occurred. Please try again.'
  },
  render: args => <ToastDemo {...args} />
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'warning',
    message: 'Please review your changes before proceeding.'
  },
  render: args => <ToastDemo {...args} />
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'info',
    message: 'Here\\'s some useful information for you.'
  },
  render: args => <ToastDemo {...args} />
}`,...u.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'success',
    message: 'Toast with manual close button',
    showClose: true
  },
  render: args => <ToastDemo {...args} />
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'info',
    message: 'This toast will close in 2 seconds',
    duration: 2000
  },
  render: args => <ToastDemo {...args} />
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'warning',
    message: 'This toast will close in 10 seconds',
    duration: 10000
  },
  render: args => <ToastDemo {...args} />
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'info',
    message: 'This toast won\\'t auto-dismiss',
    duration: 0,
    showClose: true
  },
  render: args => <ToastDemo {...args} />
}`,...g.parameters?.docs?.source}}};const H=["SuccessToast","ErrorToast","WarningToast","InfoToast","WithCloseButton","ShortDuration","LongDuration","NoDuration"];export{c as ErrorToast,u as InfoToast,m as LongDuration,g as NoDuration,d as ShortDuration,n as SuccessToast,i as WarningToast,l as WithCloseButton,H as __namedExportsOrder,A as default};
