import React, { useState } from 'react';
import { Terminal as TerminalIcon, Check, Copy } from 'lucide-react';

export default function LiveTerminal() {
  const [activeTab, setActiveTab] = useState('flutter');
  const [copied, setCopied] = useState(false);

  const flutterCode = `// Flutter Clean Architecture Engine
class GyanSetuApiService {
  final Dio _dio = Dio(BaseOptions(
    baseUrl: "https://api.gyansetu.app/v1",
    connectTimeout: const Duration(seconds: 5),
  ));

  Future<CourseResponse> fetchCourses({required String token}) async {
    final response = await _dio.get(
      "/courses/enrolled",
      options: Options(headers: {"Authorization": "Bearer $token"}),
    );
    return CourseResponse.fromJson(response.data);
  }
}`;

  const djangoCode = `# Django REST Framework API Viewset
class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.filter(is_active=True)
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=True, methods=['post'])
    def verify_teacher(self, request, pk=None):
        teacher = self.get_object()
        teacher.is_verified = True
        teacher.save()
        return Response({'status': 'Teacher Approved', 'code': 200})`;

  const activeSnippet = activeTab === 'flutter' ? flutterCode : djangoCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden font-mono text-left select-none">
      
      {/* Terminal Top Bar */}
      <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-[11px] text-slate-400 ml-2 font-semibold flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-indigo-400" />
            kashyap-dabhi ~ production-code
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('flutter')}
            className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-colors ${
              activeTab === 'flutter' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Flutter (Dart)
          </button>
          <button
            onClick={() => setActiveTab('django')}
            className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-colors ${
              activeTab === 'django' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Django (Python)
          </button>
          <button
            onClick={handleCopy}
            className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-800"
            title="Copy snippet"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Code Display Area */}
      <div className="p-4 text-xs overflow-x-auto text-slate-200 leading-relaxed max-h-[220px]">
        <pre className="text-slate-300 font-mono">
          <code>{activeSnippet}</code>
        </pre>
      </div>

      {/* Terminal Footer Status Bar */}
      <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 text-[10px] flex justify-between items-center text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-emerald-400 font-bold">Build Status: CLEAN (0 Errors)</span>
        </div>
        <div className="flex items-center gap-2 font-mono">
          <span className="text-cyan-400">Memory: 42MB</span>
          <span>|</span>
          <span className="text-indigo-400">Architecture: Clean BLoC / REST</span>
        </div>
      </div>

    </div>
  );
}
