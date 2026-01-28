import{j as a}from"./jsx-runtime-IypCLOjj.js";import{R as T,r as f}from"./index-fxF7yw4i.js";const j="_inputWrapper_p0jkf_1",S="_label_p0jkf_17",N="_inputContainer_p0jkf_29",V="_input_p0jkf_1",q="_toggleButton_p0jkf_85",P="_clearButton_p0jkf_87",t={inputWrapper:j,label:S,inputContainer:N,input:V,toggleButton:q,clearButton:P},b=T.forwardRef(({clearable:I=!1,label:g,type:m="text",...e},w)=>{const[r,y]=f.useState(!1),[h,x]=f.useState(e.defaultValue||""),C=()=>{if(x(""),e.onChange){const s={target:{value:""}};e.onChange(s)}},_=s=>{x(s.target.value),e.onChange&&e.onChange(s)},E=m==="password"&&r?"text":m;return a.jsxs("div",{className:t.inputWrapper,children:[g&&a.jsx("label",{className:t.label,children:g}),a.jsxs("div",{className:t.inputContainer,children:[a.jsx("input",{ref:w,type:E,value:h,onChange:_,className:t.input,...e}),m==="password"&&a.jsx("button",{type:"button",className:t.toggleButton,onClick:()=>y(!r),"aria-label":r?"Hide password":"Show password",children:r?"👁️":"👁️‍🗨️"}),I&&h&&a.jsx("button",{type:"button",className:t.clearButton,onClick:C,"aria-label":"Clear input",children:"✕"})]})]})});b.displayName="Input";b.__docgenInfo={description:"",methods:[],displayName:"Input",props:{clearable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},type:{defaultValue:{value:"'text'",computed:!1},required:!1}}};const B={title:"Components/Input",component:b,parameters:{layout:"centered"},tags:["autodocs"]},n={args:{type:"text",placeholder:"Enter text...",label:"Text Input"}},l={args:{type:"text",placeholder:"Type something...",clearable:!0,label:"Clearable Text Input",defaultValue:"Sample text"}},o={args:{type:"password",placeholder:"Enter password...",label:"Password Input"}},p={args:{type:"password",placeholder:"Enter password...",clearable:!0,label:"Password with Clear",defaultValue:"password123"}},u={args:{type:"number",placeholder:"Enter a number...",label:"Number Input"}},d={args:{type:"email",placeholder:"Enter email...",label:"Email Input",clearable:!0,defaultValue:"user@example.com"}},c={args:{type:"text",placeholder:"Disabled input",label:"Disabled",disabled:!0,defaultValue:"Cannot edit"}},i={args:{type:"text",placeholder:"This field is required",label:"Required Field",required:!0}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'text',
    placeholder: 'Enter text...',
    label: 'Text Input'
  }
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'text',
    placeholder: 'Type something...',
    clearable: true,
    label: 'Clearable Text Input',
    defaultValue: 'Sample text'
  }
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'password',
    placeholder: 'Enter password...',
    label: 'Password Input'
  }
}`,...o.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'password',
    placeholder: 'Enter password...',
    clearable: true,
    label: 'Password with Clear',
    defaultValue: 'password123'
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'number',
    placeholder: 'Enter a number...',
    label: 'Number Input'
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'email',
    placeholder: 'Enter email...',
    label: 'Email Input',
    clearable: true,
    defaultValue: 'user@example.com'
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'text',
    placeholder: 'Disabled input',
    label: 'Disabled',
    disabled: true,
    defaultValue: 'Cannot edit'
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'text',
    placeholder: 'This field is required',
    label: 'Required Field',
    required: true
  }
}`,...i.parameters?.docs?.source}}};const R=["TextInput","TextInputWithClear","PasswordInput","PasswordInputWithClear","NumberInput","EmailInput","DisabledInput","RequiredInput"];export{c as DisabledInput,d as EmailInput,u as NumberInput,o as PasswordInput,p as PasswordInputWithClear,i as RequiredInput,n as TextInput,l as TextInputWithClear,R as __namedExportsOrder,B as default};
