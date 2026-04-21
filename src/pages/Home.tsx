import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, BarChart3, Edit, MessageSquare, HelpCircle, ChevronRight } from 'lucide-react';

const Home: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: '岗位JD解读',
      description: '一键拆解招聘JD，翻译行业黑话，评估岗位匹配度',
      icon: FileText,
      path: '/jd-analysis',
    },
    {
      title: '求职规划',
      description: '生成个性化行动清单，明确每周任务和成长路径',
      icon: BarChart3,
      path: '/career-planning',
    },
    {
      title: '简历优化',
      description: '基于STAR法则逐句优化，提升简历匹配度和通过率',
      icon: Edit,
      path: '/resume-optimization',
    },
    {
      title: '模拟面试',
      description: '全流程面试模拟，生成专业反馈报告，提升面试能力',
      icon: MessageSquare,
      path: '/mock-interview',
    },
    {
      title: '求职答疑',
      description: '全流程问题解答，心态疏导，陪伴走完求职全程',
      icon: HelpCircle,
      path: '/qna',
    },
  ];

  const industries = [
    '互联网', '快消', '制造', '教育', '金融', '医疗',
    '零售', '咨询', 'IT服务', '房地产', '传媒', '物流',
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              大学生全流程零门槛求职陪跑助手
            </h1>
            <p className="text-xl mb-8">
              基于TRAE SOLO打造，为国内高校应届毕业生提供专业、靠谱、有温度的求职辅导服务，
              重点覆盖双非院校、冷门专业、缺乏求职资源的学生群体。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/jd-analysis"
                className="bg-white text-blue-600 px-6 py-3 rounded-md font-medium flex items-center space-x-2 hover:bg-gray-100 transition-colors"
              >
                <span>开始使用</span>
                <ChevronRight size={18} />
              </Link>
              <Link
                to="/career-planning"
                className="bg-transparent border border-white text-white px-6 py-3 rounded-md font-medium flex items-center space-x-2 hover:bg-white/10 transition-colors"
              >
                <span>了解更多</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">核心功能</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.path}
                  to={feature.path}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow animate-on-scroll opacity-0 transform translate-y-10 transition-all duration-700"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-md inline-block mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <div className="flex items-center text-blue-600 font-medium">
                    <span>立即体验</span>
                    <ChevronRight size={16} className="ml-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">行业覆盖</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {industries.map((industry, index) => (
                <div
                  key={industry}
                  className="bg-white rounded-lg shadow-sm p-4 text-center animate-on-scroll opacity-0 transform translate-y-10 transition-all duration-700"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <span className="text-gray-700 font-medium">{industry}</span>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-500 mt-8">
              覆盖12个热门行业，25个核心岗位，为不同专业背景的学生提供定制化服务
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">使用流程</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-blue-200 transform -translate-x-1/2"></div>
              
              {/* Steps */}
              <div className="space-y-12">
                {[
                  { title: '选择功能模块', description: '根据你的需求选择相应的功能模块' },
                  { title: '输入相关信息', description: '填写个人背景、JD内容或简历等信息' },
                  { title: '获取专业分析', description: '系统基于TRAE SOLO生成专业分析结果' },
                  { title: '实施行动计划', description: '根据分析结果执行相应的求职准备' },
                ].map((step, index) => (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} animate-on-scroll opacity-0 transform translate-y-10 transition-all duration-700`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <div className="md:w-1/2 mb-4 md:mb-0 md:pr-8 md:text-right">
                      <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                    <div className="relative z-10 bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="md:w-1/2 md:pl-8"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">开始你的求职之旅</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            零代码、零付费、零门槛，让TRAE SOLO成为你求职路上的得力助手
          </p>
          <Link
            to="/jd-analysis"
            className="bg-blue-600 text-white px-8 py-4 rounded-md font-medium text-lg hover:bg-blue-700 transition-colors"
          >
            立即开始
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;