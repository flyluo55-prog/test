# Hospital EMR Editor Sample

面向综合医院 EMR/HIS 的中文电子病历编辑器样例。当前版本是**前端交互原型**，使用虚构患者数据和浏览器本地存储，不适用于真实临床诊疗或正式病历归档。

## 技术栈

- Next.js App Router、React、TypeScript
- Ant Design 组件库
- Tiptap 富文本编辑器
- 浏览器 localStorage（仅原型持久化）

## 已包含

- 门诊病历、入院记录、首次病程记录、日常病程记录、手术记录、出院记录模板
- Tiptap 富文本编辑、基础格式工具栏
- 患者上下文侧栏、病历目录、模板切换
- 本地草稿保存、自动保存状态提示
- 打印/预览入口
- 签署流程演示提示（不执行真实电子签名）

## 本地运行

要求 Node.js 20.9 或更高版本。

```bash
npm install
npm run dev
```

打开 http://localhost:3000 。

生产构建：

```bash
npm run build
npm start
```

## 重要边界

1. 所有患者、诊断、生命体征和病历文本均为演示数据。
2. 本地保存只保存在当前浏览器，不代表服务端持久化。
3. “签署流程预览”不是有效电子签名；正式签署需要后端身份认证、可信时间戳、文档完整性校验、签署证据及审计。
4. 本原型不提供医嘱下达、处方开具、临床决策支持或真实患者数据处理能力。
5. 上线前必须完成医院业务验证、权限/数据隔离、合规评估、安全测试、备份恢复及灾备验证。

## 后续企业级演进

- Java 21 + Spring Boot 模块化后端
- PostgreSQL 事务数据存储及数据库迁移
- RBAC + ABAC 数据访问策略
- 病历版本、签署、归档和不可抵赖审计
- FHIR 互操作适配层、HL7 v2 / DICOM 集成
- 私有对象存储、消息队列、监控和备份体系

## 建议目录演进

```text
apps/web                 # 当前 Next.js 编辑器
apps/api                 # 后续 Spring Boot API
database/migrations      # 数据库迁移
docs/                    # 需求、架构、数据、安全文档
infrastructure/          # Docker、部署、监控
```
