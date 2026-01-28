import{j as e}from"./jsx-runtime-IypCLOjj.js";import{r as b}from"./index-fxF7yw4i.js";const j="_sidebar_ku8ib_1",M="_open_ku8ib_31",S="_overlay_ku8ib_39",y="_header_ku8ib_73",I="_title_ku8ib_89",N="_closeButton_ku8ib_103",O="_menuContainer_ku8ib_135",P="_menuItemWrapper_ku8ib_147",E="_menuItem_ku8ib_147",T="_expanded_ku8ib_197",D="_icon_ku8ib_205",w="_label_ku8ib_215",A="_chevron_ku8ib_229",B="_submenu_ku8ib_241",s={sidebar:j,open:M,overlay:S,header:y,title:I,closeButton:N,menuContainer:O,menuItemWrapper:P,menuItem:E,expanded:T,icon:D,label:w,chevron:A,submenu:B},l=({items:p,isOpen:o,onClose:r,width:C="300px"})=>{const[a,x]=b.useState(new Set),_=n=>{const i=new Set(a);i.has(n)?i.delete(n):i.add(n),x(i)},v=n=>{n.children&&n.children.length>0?_(n.id):n.onClick&&(n.onClick(),n.children||r())},h=(n,i=0)=>e.jsxs("div",{className:s.menuItemWrapper,children:[e.jsxs("button",{className:`${s.menuItem} ${a.has(n.id)?s.expanded:""}`,onClick:()=>v(n),style:{paddingLeft:`${i*1.5+1}rem`},children:[n.icon&&e.jsx("span",{className:s.icon,children:n.icon}),e.jsx("span",{className:s.label,children:n.label}),n.children&&n.children.length>0&&e.jsx("span",{className:s.chevron,children:a.has(n.id)?"▼":"▶"})]}),n.children&&n.children.length>0&&a.has(n.id)&&e.jsx("div",{className:s.submenu,children:n.children.map(f=>h(f,i+1))})]},n.id);return e.jsxs(e.Fragment,{children:[o&&e.jsx("div",{className:s.overlay,onClick:r}),e.jsxs("nav",{className:`${s.sidebar} ${o?s.open:""}`,style:{width:C},children:[e.jsxs("div",{className:s.header,children:[e.jsx("h2",{className:s.title,children:"Menu"}),e.jsx("button",{className:s.closeButton,onClick:r,"aria-label":"Close menu",children:"✕"})]}),e.jsx("div",{className:s.menuContainer,children:p.map(n=>h(n))})]})]})};l.displayName="SidebarMenu";l.__docgenInfo={description:"",methods:[],displayName:"SidebarMenu",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"MenuItem"}],raw:"MenuItem[]"},description:""},isOpen:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},width:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'300px'",computed:!1}}}};const q={title:"Components/SidebarMenu",component:l,parameters:{layout:"fullscreen"},tags:["autodocs"]},g=[{id:"1",label:"Dashboard",icon:"📊",onClick:()=>console.log("Dashboard clicked")},{id:"2",label:"Profile",icon:"👤",onClick:()=>console.log("Profile clicked")},{id:"3",label:"Settings",icon:"⚙️",onClick:()=>console.log("Settings clicked")}],t=[{id:"1",label:"Dashboard",icon:"📊",onClick:()=>console.log("Dashboard clicked")},{id:"2",label:"Products",icon:"📦",children:[{id:"2-1",label:"All Products",onClick:()=>console.log("All Products clicked")},{id:"2-2",label:"Add Product",onClick:()=>console.log("Add Product clicked")},{id:"2-3",label:"Categories",children:[{id:"2-3-1",label:"Electronics",onClick:()=>console.log("Electronics clicked")},{id:"2-3-2",label:"Clothing",onClick:()=>console.log("Clothing clicked")}]}]},{id:"3",label:"Users",icon:"👥",children:[{id:"3-1",label:"Manage Users",onClick:()=>console.log("Manage Users clicked")},{id:"3-2",label:"Roles",onClick:()=>console.log("Roles clicked")}]},{id:"4",label:"Settings",icon:"⚙️",onClick:()=>console.log("Settings clicked")}],k=({items:p})=>{const[o,r]=b.useState(!0);return e.jsxs("div",{style:{height:"100vh",position:"relative"},children:[e.jsxs("div",{style:{padding:"2rem",background:"#f5f5f5",minHeight:"100vh"},children:[e.jsx("button",{onClick:()=>r(!o),style:{padding:"0.75rem 1.5rem",fontSize:"1rem",cursor:"pointer",marginBottom:"2rem"},children:o?"Close Menu":"Open Menu"}),e.jsx("h1",{children:"Page Content"}),e.jsx("p",{children:"Click the menu button to toggle the sidebar. Click the background to close it."})]}),e.jsx(l,{items:p,isOpen:o,onClose:()=>r(!1)})]})},d={args:{items:g,isOpen:!0,onClose:()=>{}},render:()=>e.jsx(k,{items:g})},c={args:{items:t,isOpen:!0,onClose:()=>{}},render:()=>e.jsx(k,{items:t})},u={args:{items:t,isOpen:!0,onClose:()=>{}},render:()=>e.jsxs("div",{style:{height:"100vh",position:"relative"},children:[e.jsxs("div",{style:{padding:"2rem",background:"#f5f5f5",minHeight:"100vh"},children:[e.jsx("h1",{children:"Page Content"}),e.jsx("p",{children:"The sidebar is open by default."})]}),e.jsx(l,{items:t,isOpen:!0,onClose:()=>{}})]})},m={args:{items:t,isOpen:!1,onClose:()=>{}},render:()=>e.jsxs("div",{style:{height:"100vh",position:"relative"},children:[e.jsxs("div",{style:{padding:"2rem",background:"#f5f5f5",minHeight:"100vh"},children:[e.jsx("h1",{children:"Page Content"}),e.jsx("p",{children:"The sidebar is closed."})]}),e.jsx(l,{items:t,isOpen:!1,onClose:()=>{}})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: SimpleMenuItems,
    isOpen: true,
    onClose: () => {}
  },
  render: () => <SidebarMenuDemo items={SimpleMenuItems} />
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    items: NestedMenuItems,
    isOpen: true,
    onClose: () => {}
  },
  render: () => <SidebarMenuDemo items={NestedMenuItems} />
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    items: NestedMenuItems,
    isOpen: true,
    onClose: () => {}
  },
  render: () => <div style={{
    height: '100vh',
    position: 'relative'
  }}>\r
      <div style={{
      padding: '2rem',
      background: '#f5f5f5',
      minHeight: '100vh'
    }}>\r
        <h1>Page Content</h1>\r
        <p>The sidebar is open by default.</p>\r
      </div>\r
      <SidebarMenu items={NestedMenuItems} isOpen={true} onClose={() => {}} />\r
    </div>
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    items: NestedMenuItems,
    isOpen: false,
    onClose: () => {}
  },
  render: () => <div style={{
    height: '100vh',
    position: 'relative'
  }}>\r
      <div style={{
      padding: '2rem',
      background: '#f5f5f5',
      minHeight: '100vh'
    }}>\r
        <h1>Page Content</h1>\r
        <p>The sidebar is closed.</p>\r
      </div>\r
      <SidebarMenu items={NestedMenuItems} isOpen={false} onClose={() => {}} />\r
    </div>
}`,...m.parameters?.docs?.source}}};const W=["SimpleMenu","NestedMenu","OpenState","ClosedState"];export{m as ClosedState,c as NestedMenu,u as OpenState,d as SimpleMenu,W as __namedExportsOrder,q as default};
