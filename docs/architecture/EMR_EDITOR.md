# EMR 核心编辑器设计

## 目标与边界
当前前端是交互原型，不是临床可用产品。患者与医疗内容均为虚构数据，草稿保存在浏览器 localStorage。签署按钮仅展示流程说明，不创建电子签名。

## 文书模板
首批样例：普通门诊病历、住院入院记录、首次病程记录、日常病程记录、手术记录、出院记录。模板必须具有版本号、适用范围、生效日期、审核人及停用状态；不得在客户端硬编码生产模板规则。

## 文档模型
建议后端将文书元数据与内容分离：
- medical_document：患者、就诊、文书类型、模板版本、状态、作者、科室、时间
- medical_document_version：不可变版本、结构化 JSON、渲染版本、内容哈希、创建者
- medical_document_signature：签署人、身份验证方式、签署时间、签署证据、签署文档版本
- medical_document_audit：查看、编辑、保存、签署、撤销、更正、导出等审计事件

内容同时保留结构化字段和编辑器 JSON；HTML/PDF 应由可信服务端渲染，不能把客户端 HTML 当作可信记录。

## 生命周期
DRAFT -> PENDING_SIGNATURE -> SIGNED -> ARCHIVED。签署后禁止原位覆盖；更正必须创建新版本，保留原文、原因、操作者、时间及关联关系。具体状态机按文书类型和医院制度细化。

## 编辑器要求
- 基于 Tiptap/ProseMirror 的受控 schema，禁止任意脚本/嵌入内容。
- 模板字段具备类型、必填规则、校验规则、可见性和权限策略。
- 自动保存使用服务端版本号/ETag 做乐观并发控制；冲突必须提示并保留两份内容，不可静默覆盖。
- 支持草稿恢复、网络断开提示、保存失败重试、操作审计。
- 目录定位、分页打印、表格、列表、特殊符号、图片/附件引用需按临床需求逐步实现。
- 无障碍键盘操作、中文输入法、长文档性能和浏览器兼容性纳入测试。

## 后端接口建议
- POST /api/v1/clinical-documents
- GET /api/v1/clinical-documents/{id}
- PUT /api/v1/clinical-documents/{id}/draft (If-Match)
- POST /api/v1/clinical-documents/{id}/submit
- POST /api/v1/clinical-documents/{id}/sign
- POST /api/v1/clinical-documents/{id}/corrections
- GET /api/v1/clinical-documents/{id}/versions
- GET /api/v1/clinical-documents/{id}/audit-events

所有接口需执行患者/就诊范围授权、RBAC+ABAC、输入校验、幂等控制、审计和速率限制。签署端点不得仅依赖前端传来的用户名或角色。

## 安全与合规
生产环境禁止把真实患者数据存入 localStorage、浏览器日志或分析埋点。采用 HTTPS、短时会话、服务端授权、敏感数据最小化、密钥管理、私有文件存储、备份恢复和安全审计。上线前完成所在地法规及医院制度评估、渗透测试、临床验收和灾备演练。
