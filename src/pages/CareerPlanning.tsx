import React, { useState } from 'react';
import { BarChart3, Loading, CheckCircle } from 'lucide-react';

const CareerPlanning: React.FC = () => {
  const [formData, setFormData] = useState({
    education: '',
    major: '',
    experience: '',
    targetIndustry: '',
    targetPosition: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [actionPlan, setActionPlan] = useState<{
    weeks: Array<{
      week: number;
      tasks: string[];
      validation: string;
    }>;
    coreCompetencies: string[];
    learningResources: string[];
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    // 简单验证表单
    if (!formData.education || !formData.major || !formData.targetIndustry || !formData.targetPosition) {
      alert('请填写完整的个人信息');
      return;
    }

    setIsGenerating(true);

    // 模拟API调用延迟
    setTimeout(() => {
      // 模拟生成的行动清单
      const mockPlan = {
        weeks: [
          {
            week: 1,
            tasks: [
              '梳理个人优势和劣势',
              '确定目标岗位的具体要求',
              '创建求职时间线',
            ],
            validation: '完成个人SWOT分析报告',
          },
          {
            week: 2,
            tasks: [
              '优化简历内容',
              '准备通用面试问题答案',
              '开始关注目标公司招聘信息',
            ],
            validation: '完成简历初稿并获得反馈',
          },
          {
            week: 3,
            tasks: [
              '学习目标岗位的核心技能',
              '参加行业相关线上课程',
              '更新LinkedIn等社交平台资料',
            ],
            validation: '完成一门相关技能课程',
          },
          {
            week: 4,
            tasks: [
              '开始投递简历',
              '练习面试技巧',
              '准备作品集（如有需要）',
            ],
            validation: '投递至少10份简历',
          },
          {
            week: 5,
            tasks: [
              '参加面试',
              '总结面试经验',
              '调整求职策略',
            ],
            validation: '获得至少1次面试机会',
          },
          {
            week: 6,
            tasks: [
              '继续投递简历',
              '深化专业知识学习',
              '拓展职业人脉',
            ],
            validation: '建立至少5个行业人脉关系',
          },
        ],
        coreCompetencies: [
          '数据分析能力',
          '项目管理能力',
          '沟通表达能力',
          '行业专业知识',
        ],
        learningResources: [
          'Coursera相关课程',
          '行业专业书籍',
          'LinkedIn Learning',
          '行业公众号和博客',
        ],
      };

      setActionPlan(mockPlan);
      setIsGenerating(false);
    }, 2000);
  };

  const handleReset = () => {
    setFormData({
      education: '',
      major: '',
      experience: '',
      targetIndustry: '',
      targetPosition: '',
    });
    setActionPlan(null);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">求职规划</h1>

        {/* 个人信息输入 */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">个人信息</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 mb-2">学历</label>
              <input
                type="text"
                name="education"
                value={formData.education}
                onChange={handleChange}
                placeholder="如：本科、硕士"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">专业</label>
              <input
                type="text"
                name="major"
                value={formData.major}
                onChange={handleChange}
                placeholder="如：计算机科学、市场营销"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">实习/工作经历</label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="请简要描述你的实习或工作经历..."
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">目标行业</label>
              <input
                type="text"
                name="targetIndustry"
                value={formData.targetIndustry}
                onChange={handleChange}
                placeholder="如：互联网、金融"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">目标岗位</label>
              <input
                type="text"
                name="targetPosition"
                value={formData.targetPosition}
                onChange={handleChange}
                placeholder="如：产品经理、数据分析师"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="mt-6 flex space-x-4">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              {isGenerating ? (
                <>
                  <Loading size={18} className="animate-spin" />
                  <span>生成中...</span>
                </>
              ) : (
                <>
                  <BarChart3 size={18} />
                  <span>生成行动清单</span>
                </>
              )}
            </button>
            <button
              onClick={handleReset}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-medium hover:bg-gray-300 transition-colors"
            >
              重置
            </button>
          </div>
        </div>

        {/* 行动清单展示 */}
        {actionPlan && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-6">
                <CheckCircle size={24} className="text-green-500 mr-2" />
                <h2 className="text-xl font-semibold">个性化求职行动清单</h2>
              </div>

              {/* 核心能力要求 */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-3 text-gray-800">核心能力要求</h3>
                <div className="flex flex-wrap gap-2">
                  {actionPlan.coreCompetencies.map((competency, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                    >
                      {competency}
                    </span>
                  ))}
                </div>
              </div>

              {/* 学习资源推荐 */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-3 text-gray-800">推荐学习资源</h3>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  {actionPlan.learningResources.map((resource, index) => (
                    <li key={index}>{resource}</li>
                  ))}
                </ul>
              </div>

              {/* 周计划 */}
              <div>
                <h3 className="text-lg font-medium mb-4 text-gray-800">周维度行动清单</h3>
                <div className="space-y-6">
                  {actionPlan.weeks.map((weekPlan) => (
                    <div key={weekPlan.week} className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-gray-800 mb-2">第 {weekPlan.week} 周</h4>
                      <ul className="list-disc pl-5 space-y-1 text-gray-600 mb-2">
                        {weekPlan.tasks.map((task, index) => (
                          <li key={index}>{task}</li>
                        ))}
                      </ul>
                      <div className="bg-gray-50 p-2 rounded-md">
                        <span className="text-sm font-medium text-gray-700">验证标准：</span>
                        <span className="text-sm text-gray-600">{weekPlan.validation}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerPlanning;