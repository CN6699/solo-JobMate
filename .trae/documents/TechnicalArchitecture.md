## 1. Architecture Design
```mermaid
graph TD
  A[前端应用] --> B[TRAE SOLO API]
  A --> C[本地存储]
  B --> D[大语言模型]
  B --> E[联网检索]
  B --> F[结构化输出]
  A --> G[用户输入]
  A --> H[结果展示]
```

## 2. Technology Description
- 前端：React@18 + TypeScript + Tailwind CSS@3 + Vite
- 初始化工具：vite-init
- 后端：无（直接调用TRAE SOLO API）
- 数据存储：浏览器本地存储（localStorage）
- 外部服务：TRAE SOLO API

## 3. Route Definitions
| 路由 | 用途 |
|------|------|
| / | 首页，功能导航与介绍 |
| /jd-analysis | 岗位JD解读功能 |
| /career-planning | 求职规划功能 |
| /resume-optimization | 简历优化功能 |
| /mock-interview | 模拟面试功能 |
| /qna | 求职答疑功能 |

## 4. API Definitions
### 4.1 TRAE SOLO API调用
```typescript
interface SoloApiRequest {
  prompt: string;
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
}

interface SoloApiResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    text: string;
    index: number;
    logprobs: any;
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}
```

## 5. Server Architecture Diagram
- 不适用，本项目为纯前端应用

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
  USER ||--o{ JD_ANALYSIS : has
  USER ||--o{ CAREER_PLAN : has
  USER ||--o{ RESUME_OPTIMIZATION : has
  USER ||--o{ MOCK_INTERVIEW : has
  USER ||--o{ QNA_HISTORY : has

  USER {
    string userId
    string name
    string email
    string education
    string major
    string experience
  }

  JD_ANALYSIS {
    string analysisId
    string jdContent
    string analysisResult
    string timestamp
  }

  CAREER_PLAN {
    string planId
    string userInfo
    string planContent
    string timestamp
  }

  RESUME_OPTIMIZATION {
    string optimizationId
    string originalResume
    string optimizedResume
    string score
    string timestamp
  }

  MOCK_INTERVIEW {
    string interviewId
    string industry
    string position
    string interviewHistory
    string feedback
    string timestamp
  }

  QNA_HISTORY {
    string questionId
    string question
    string answer
    string timestamp
  }
```

### 6.2 Data Definition Language
- 不适用，本项目使用浏览器本地存储，无需数据库DDL