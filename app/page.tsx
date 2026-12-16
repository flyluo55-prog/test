"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Alert, Avatar, Button, Dropdown, Input, Modal, Select, Space, Tag, Tooltip, message
} from "antd";
import type { MenuProps } from "antd";
import {
  AppstoreOutlined, BoldOutlined, CheckCircleOutlined, CheckOutlined, ClockCircleOutlined,
  CloudSyncOutlined, DownOutlined, FileAddOutlined, FilePdfOutlined, FileTextOutlined,
  HistoryOutlined, ItalicOutlined, OrderedListOutlined, PrinterOutlined, SaveOutlined,
  SearchOutlined, SettingOutlined, SignatureOutlined, TableOutlined, UnderlineOutlined,
  UnorderedListOutlined, UserOutlined
} from "@ant-design/icons";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableCell } from "@tiptap/extension-table-cell";

type Template = { id: string; name: string; category: string; title: string; sections: string[]; html: string };

const templates: Template[] = [
  { id:"outpatient", name:"普通门诊病历", category:"门诊文书", title:"门诊病历", sections:["主诉","现病史","既往史","个人史","过敏史","体格检查","辅助检查","初步诊断","处理意见"], html:`<h2>主诉</h2><p>反复头痛 3 天。</p><h2>现病史</h2><p>患者自述 3 天前出现头痛，具体部位、性质、程度、持续时间及伴随症状需进一步询问。</p><h2>既往史</h2><p>既往疾病史、手术史及重大外伤史：待补充。</p><h2>个人史</h2><p>生活习惯及相关暴露史：待补充。</p><h2>过敏史</h2><p>药物及其他过敏史：待核实。</p><h2>体格检查</h2><p>生命体征及系统查体：待检查后记录。</p><h2>辅助检查</h2><p>相关检查检验结果：待补充。</p><h2>初步诊断</h2><p>待接诊医生评估后填写。</p><h2>处理意见</h2><p>诊疗计划及健康指导：待填写。</p>` },
  { id:"admission", name:"住院入院记录", category:"住院文书", title:"入院记录", sections:["一般资料","主诉","现病史","既往史","个人史","婚育史","家族史","体格检查","专科检查","辅助检查","初步诊断","诊疗计划"], html:`<h2>一般资料</h2><p>入院日期、记录日期、病史陈述者及可靠程度：待填写。</p><h2>主诉</h2><p>主要症状及持续时间：待填写。</p><h2>现病史</h2><p>起病情况、主要症状特点、病情发展、诊疗经过及目前情况：待填写。</p><h2>既往史</h2><p>既往疾病、手术、外伤、输血及预防接种史：待填写。</p><h2>个人史</h2><p>出生地、居住史、职业暴露及生活习惯：待填写。</p><h2>婚育史</h2><p>婚育相关情况：按实际情况记录。</p><h2>家族史</h2><p>家族成员健康及遗传相关病史：待填写。</p><h2>体格检查</h2><p>体温、脉搏、呼吸、血压及系统查体：待检查后记录。</p><h2>专科检查</h2><p>专科检查所见：待填写。</p><h2>辅助检查</h2><p>已有检查检验资料及日期：待填写。</p><h2>初步诊断</h2><p>待主管医生评估后填写。</p><h2>诊疗计划</h2><p>拟完善的检查、治疗及观察计划：待填写。</p>` },
  { id:"first-course", name:"首次病程记录", category:"住院文书", title:"首次病程记录", sections:["病例特点","拟诊讨论","诊断依据","鉴别诊断","诊疗计划"], html:`<h2>病例特点</h2><p>归纳病史、阳性体征及重要辅助检查结果：待填写。</p><h2>拟诊讨论</h2><p>结合现有资料进行临床分析：待填写。</p><h2>诊断依据</h2><p>列明支持诊断的病史、体征及检查依据：待填写。</p><h2>鉴别诊断</h2><p>列出需要鉴别的疾病及依据：待填写。</p><h2>诊疗计划</h2><p>拟行检查、治疗、观察及健康教育计划：待填写。</p>` },
  { id:"daily-course", name:"日常病程记录", category:"住院文书", title:"日常病程记录", sections:["病情变化","查体及检查","分析与评估","处理计划"], html:`<h2>病情变化</h2><p>患者主观症状、一般情况及病情变化：待填写。</p><h2>查体及检查</h2><p>重点体征、生命体征及新回报检查结果：待填写。</p><h2>分析与评估</h2><p>对当前病情、疗效及风险进行分析：待填写。</p><h2>处理计划</h2><p>后续诊疗计划及调整理由：待填写。</p>` },
  { id:"operation", name:"手术记录", category:"手术文书", title:"手术记录", sections:["术前诊断","术中诊断","手术名称","手术日期","麻醉方式","手术经过","术中情况","术后处理"], html:`<h2>术前诊断</h2><p>待填写。</p><h2>术中诊断</h2><p>待填写。</p><h2>手术名称</h2><p>待填写。</p><h2>手术日期</h2><p>待填写。</p><h2>麻醉方式</h2><p>待填写。</p><h2>手术经过</h2><p>按实际手术过程客观记录：待填写。</p><h2>术中情况</h2><p>出血量、输血、标本及异常情况：待填写。</p><h2>术后处理</h2><p>术后医嘱及注意事项：待填写。</p>` },
  { id:"discharge", name:"出院记录", category:"住院文书", title:"出院记录", sections:["入院情况","诊疗经过","出院情况","出院诊断","出院医嘱"], html:`<h2>入院情况</h2><p>入院时主要症状、体征及诊断：待填写。</p><h2>诊疗经过</h2><p>住院期间重要检查、治疗及病情变化：待填写。</p><h2>出院情况</h2><p>出院时症状、体征及恢复情况：待填写。</p><h2>出院诊断</h2><p>待主管医生确认。</p><h2>出院医嘱</h2><p>用药、复诊、康复及注意事项：待填写。</p>` }
];

const STORAGE_KEY = "emr-editor-demo-v1";

export default function Home() {
  const [templateId, setTemplateId] = useState("outpatient");
  const [savedAt, setSavedAt] = useState("");
  const [dirty, setDirty] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [signOpen, setSignOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [messageApi, contextHolder] = message.useMessage();
  const template = templates.find(t => t.id === templateId) ?? templates[0];

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: "在此输入病历内容。请依据实际问诊、查体和检查结果客观记录。" }),
      Table.configure({ resizable: true }), TableRow, TableHeader, TableCell
    ],
    content: template.html,
    immediatelyRender: false,
    onUpdate: () => setDirty(true)
  });

  useEffect(() => {
    if (!editor) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const data = JSON.parse(raw) as Record<string, string>;
        if (data[templateId]) editor.commands.setContent(data[templateId]);
      } catch { /* ignore invalid demo draft */ }
    }
  }, [editor, templateId]);

  useEffect(() => {
    if (!editor || !dirty) return;
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const data = raw ? JSON.parse(raw) as Record<string,string> : {};
        data[templateId] = editor.getHTML();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setSavedAt(new Date().toLocaleTimeString("zh-CN", { hour:"2-digit", minute:"2-digit", second:"2-digit" }));
        setDirty(false);
      } catch { messageApi.error("浏览器本地保存失败"); }
    }, 800);
    return () => window.clearTimeout(timer);
  }, [editor, dirty, templateId, messageApi]);

  const filteredTemplates = useMemo(() => templates.filter(t => t.name.includes(search) || t.category.includes(search)), [search]);

  const switchTemplate = (id: string) => {
    setTemplateId(id);
    const selected = templates.find(t => t.id === id);
    if (selected) {
      editor?.commands.setContent(selected.html);
      setDirty(true);
    }
  };

  const tool = (label: string, active: boolean, action: () => void, icon: React.ReactNode) => (
    <Tooltip title={label}><Button type={active ? "primary" : "text"} size="small" icon={icon} onClick={action} /></Tooltip>
  );

  const templateMenu: MenuProps = {
    items: templates.map(t => ({ key:t.id, label:t.name, onClick:()=>switchTemplate(t.id) }))
  };

  const saveNow = () => {
    if (!editor) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) as Record<string,string> : {};
    data[templateId] = editor.getHTML();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setDirty(false);
    setSavedAt(new Date().toLocaleTimeString("zh-CN"));
    messageApi.success("演示草稿已保存到当前浏览器");
  };

  return (
    <main className="app-shell">
      {contextHolder}
      <header className="topbar">
        <div className="brand"><div className="brand-mark">✚</div><span>智慧医院 <span style={{color:"#8290a3",fontWeight:400}}>· 电子病历工作站</span></span></div>
        <div className="top-actions">
          <Tag color="blue">演示环境</Tag>
          <Button type="text" icon={<HistoryOutlined />}>操作记录</Button>
          <Button type="text" icon={<SettingOutlined />}>设置</Button>
          <div className="user-chip"><Avatar size={30} style={{background:"#e7efff",color:"#245ab4"}}>李</Avatar><span>李医生</span><DownOutlined style={{fontSize:10,color:"#8793a3"}} /></div>
        </div>
      </header>

      <div className="workspace">
        <section className="patient-banner">
          <div className="patient-main">
            <div className="patient-avatar"><UserOutlined /></div>
            <div>
              <div><span className="patient-name">张某某</span><Tag color="blue">门诊患者</Tag><Tag color="success">就诊中</Tag></div>
              <div className="patient-meta">患者编号：DEMO-PAT-0001　·　就诊号：DEMO-OP-20260001</div>
            </div>
          </div>
          <div className="patient-facts">
            <div><div className="fact-label">性别 / 年龄</div><div className="fact-value">男 / 45 岁</div></div>
            <div><div className="fact-label">就诊科室</div><div className="fact-value">全科医学科</div></div>
            <div><div className="fact-label">接诊医生</div><div className="fact-value">李医生</div></div>
            <div><div className="fact-label">就诊日期</div><div className="fact-value">2026-12-16</div></div>
          </div>
        </section>

        <div className="content-grid">
          <aside className="panel left-panel">
            <div className="panel-title"><span>病历文书</span><Tag>{templates.length} 个模板</Tag></div>
            <div className="template-select">
              <Input size="small" prefix={<SearchOutlined />} placeholder="搜索病历模板" value={search} onChange={e=>setSearch(e.target.value)} />
            </div>
            <div className="outline-title">文书模板</div>
            {filteredTemplates.map(t => (
              <div key={t.id} className={`outline-item ${templateId===t.id?"active":""}`} onClick={()=>switchTemplate(t.id)}>
                <span className="outline-dot" />{t.name}
              </div>
            ))}
            <div className="outline-title" style={{marginTop:12}}>当前文书目录</div>
            {template.sections.map((s,i)=><div key={s} className="outline-item" onClick={()=>messageApi.info("可在文书中定位："+s)}><span className="outline-dot"/>{s}</div>)}
            <div style={{padding:14}}><Alert type="info" showIcon message="模板提示" description="模板内容仅用于交互演示，正式模板须经医院医务、病案及临床部门审核。" /></div>
          </aside>

          <section className="panel editor-panel">
            <div className="editor-toolbar-head">
              <div><div className="editor-heading">{template.name}</div><div className="editor-subtitle">文书类型：{template.category}　·　模板版本：DEMO-1.0</div></div>
              <Space>
                <Tag color="warning">草稿</Tag>
                <Dropdown menu={templateMenu}><Button size="small">切换模板 <DownOutlined /></Button></Dropdown>
              </Space>
            </div>
            <div className="toolbar">
              {tool("加粗", !!editor?.isActive("bold"), ()=>editor?.chain().focus().toggleBold().run(), <BoldOutlined />)}
              {tool("斜体", !!editor?.isActive("italic"), ()=>editor?.chain().focus().toggleItalic().run(), <ItalicOutlined />)}
              {tool("无序列表", !!editor?.isActive("bulletList"), ()=>editor?.chain().focus().toggleBulletList().run(), <UnorderedListOutlined />)}
              {tool("有序列表", !!editor?.isActive("orderedList"), ()=>editor?.chain().focus().toggleOrderedList().run(), <OrderedListOutlined />)}
              <span className="toolbar-sep"/>
              <Tooltip title="插入表格"><Button size="small" type="text" icon={<TableOutlined />} onClick={()=>editor?.chain().focus().insertTable({rows:3,cols:3,withHeaderRow:true}).run()} /></Tooltip>
              <Tooltip title="撤销"><Button size="small" type="text" onClick={()=>editor?.chain().focus().undo().run()}>↶</Button></Tooltip>
              <Tooltip title="重做"><Button size="small" type="text" onClick={()=>editor?.chain().focus().redo().run()}>↷</Button></Tooltip>
              <span style={{marginLeft:"auto",fontSize:11,color:"#8995a6"}}>支持富文本编辑</span>
            </div>
            <div className="editor-paper-wrap">
              <article className="editor-paper">
                <div className="paper-hospital">演 示 医 疗 机 构</div>
                <div className="paper-title">{template.title}</div>
                <hr className="paper-rule"/>
                <div className="record-meta">
                  <div>姓名：<b>张某某</b></div><div>性别：<b>男</b></div><div>年龄：<b>45 岁</b></div>
                  <div>患者编号：<b>DEMO-PAT-0001</b></div><div>就诊号：<b>DEMO-OP-20260001</b></div><div>科室：<b>全科医学科</b></div>
                </div>
                <EditorContent editor={editor} />
                <div className="paper-footer"><span>演示文书 · 未签署 · 不具备临床效力</span><span>第 1 页</span></div>
              </article>
            </div>
            <div className="action-footer">
              <div className="save-state"><span className="status-dot" style={{background:dirty?"#e3a32c":"#20a36b"}}/>{dirty?"有未保存修改":savedAt?`本地已保存 ${savedAt}`:"演示草稿"}</div>
              <Space wrap>
                <Button size="middle" icon={<SaveOutlined />} onClick={saveNow}>保存草稿</Button>
                <Button size="middle" icon={<FilePdfOutlined />} onClick={()=>setPreviewOpen(true)}>预览 / 打印</Button>
                <Button type="primary" icon={<SignatureOutlined />} onClick={()=>setSignOpen(true)}>签署流程</Button>
              </Space>
            </div>
          </section>

          <aside className="panel right-panel">
            <div className="panel-title">患者摘要 <Tag color="processing">演示数据</Tag></div>
            <div className="side-section">
              <div className="side-label">基本信息</div>
              <div className="side-value">张某某 · 男 · 45 岁<br/>患者编号：DEMO-PAT-0001<br/>血型：未录入</div>
            </div>
            <div className="side-section">
              <div className="side-label">生命体征（模拟）</div>
              <div className="vital-grid">
                <div className="vital"><strong>36.5℃</strong><span>体温</span></div>
                <div className="vital"><strong>76 次/分</strong><span>脉搏</span></div>
                <div className="vital"><strong>18 次/分</strong><span>呼吸</span></div>
                <div className="vital"><strong>120/80</strong><span>血压 mmHg</span></div>
              </div>
            </div>
            <div className="side-section">
              <div className="side-label">过敏史</div>
              <div className="side-value"><Tag color="default">尚未核实</Tag><br/>请在接诊时核对并记录来源。</div>
            </div>
            <div className="side-section">
              <div className="side-label">既往就诊</div>
              <div className="side-value">暂无关联历史记录</div>
            </div>
            <div className="side-section">
              <div className="side-label">文书状态</div>
              <Space direction="vertical" size={8}>
                <Tag color="warning">草稿 · 未签署</Tag>
                <span style={{fontSize:12,color:"#8491a4"}}>签署、归档需后端服务及医院流程支持。</span>
              </Space>
            </div>
          </aside>
        </div>
        <div className="disclaimer">本页面仅为软件交互原型 · 使用虚构数据 · 不得用于真实患者诊疗、处方或正式病历归档</div>
      </div>

      <Modal title="病历预览 / 打印" open={previewOpen} onCancel={()=>setPreviewOpen(false)} footer={[
        <Button key="close" onClick={()=>setPreviewOpen(false)}>关闭</Button>,
        <Button key="print" type="primary" icon={<PrinterOutlined />} onClick={()=>window.print()}>打印</Button>
      ]} width={900}>
        <div style={{padding:20,background:"#f7f9fc",maxHeight:"65vh",overflow:"auto"}}>
          <div style={{background:"#fff",padding:32,minHeight:420}}>
            <div style={{textAlign:"center",color:"#7a8799"}}>演 示 医 疗 机 构</div>
            <h2 style={{textAlign:"center"}}>{template.title}</h2>
            <p>患者：张某某　性别：男　年龄：45 岁　就诊号：DEMO-OP-20260001</p>
            <div dangerouslySetInnerHTML={{__html:editor?.getHTML() ?? ""}} />
            <p style={{color:"#999",fontSize:12,marginTop:30}}>演示文书 · 未签署 · 不具备临床效力</p>
          </div>
        </div>
      </Modal>

      <Modal title="电子签署流程说明" open={signOpen} onCancel={()=>setSignOpen(false)} footer={<Button type="primary" onClick={()=>setSignOpen(false)}>我知道了</Button>}>
        <Alert type="warning" showIcon message="当前为演示模式，未执行真实签署" description="正式环境必须由服务端验证签署人身份与权限，固化待签文档版本，记录可信时间、签署证据和文档完整性校验值，并按医院制度处理撤销、更正及归档。此按钮不会生成有效电子签名。" />
        <div style={{marginTop:16,lineHeight:2,color:"#53647b"}}>当前文书：{template.name}<br/>文书状态：草稿<br/>当前登录演示用户：李医生</div>
      </Modal>
    </main>
  );
}
