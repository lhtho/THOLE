import { useState } from 'react';

interface Solution {
  type: 'two-roots' | 'one-root' | 'no-real-root' | 'infinite' | 'no-solution' | 'linear';
  x1?: number;
  x2?: number;
  message?: string;
}

function App() {
  const [a, setA] = useState<string>('');
  const [b, setB] = useState<string>('');
  const [c, setC] = useState<string>('');
  const [solution, setSolution] = useState<Solution | null>(null);

  const solveQuadratic = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    const numC = parseFloat(c);

    // Kiểm tra input hợp lệ
    if (isNaN(numA) || isNaN(numB) || isNaN(numC)) {
      setSolution({
        type: 'no-solution',
        message: 'Vui lòng nhập đầy đủ các hệ số a, b, c'
      });
      return;
    }

    // Trường hợp a = 0 (không phải phương trình bậc 2)
    if (numA === 0) {
      if (numB === 0) {
        if (numC === 0) {
          setSolution({
            type: 'infinite',
            message: 'Phương trình có vô số nghiệm'
          });
        } else {
          setSolution({
            type: 'no-solution',
            message: 'Phương trình vô nghiệm'
          });
        }
      } else {
        // Phương trình bậc nhất: bx + c = 0
        const x = -numC / numB;
        setSolution({
          type: 'linear',
          x1: x,
          message: `Đây là phương trình bậc nhất với nghiệm x = ${x.toFixed(4)}`
        });
      }
      return;
    }

    // Tính delta
    const delta = numB * numB - 4 * numA * numC;

    if (delta < 0) {
      setSolution({
        type: 'no-real-root',
        message: `Δ = ${delta.toFixed(4)} < 0. Phương trình vô nghiệm thực`
      });
    } else if (delta === 0) {
      const x = -numB / (2 * numA);
      setSolution({
        type: 'one-root',
        x1: x,
        message: `Δ = 0. Phương trình có nghiệm kép`
      });
    } else {
      const x1 = (-numB + Math.sqrt(delta)) / (2 * numA);
      const x2 = (-numB - Math.sqrt(delta)) / (2 * numA);
      setSolution({
        type: 'two-roots',
        x1: x1,
        x2: x2,
        message: `Δ = ${delta.toFixed(4)} > 0. Phương trình có 2 nghiệm phân biệt`
      });
    }
  };

  const reset = () => {
    setA('');
    setB('');
    setC('');
    setSolution(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Giải Phương Trình Bậc 2
          </h1>
          <p className="text-gray-600">
            ax² + bx + c = 0
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          {/* Input Section */}
          <div className="space-y-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hệ số a (a ≠ 0 cho phương trình bậc 2)
              </label>
              <input
                type="number"
                step="any"
                value={a}
                onChange={(e) => setA(e.target.value)}
                placeholder="Nhập hệ số a"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hệ số b
              </label>
              <input
                type="number"
                step="any"
                value={b}
                onChange={(e) => setB(e.target.value)}
                placeholder="Nhập hệ số b"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hệ số c
              </label>
              <input
                type="number"
                step="any"
                value={c}
                onChange={(e) => setC(e.target.value)}
                placeholder="Nhập hệ số c"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={solveQuadratic}
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-md"
            >
              Giải phương trình
            </button>
            <button
              onClick={reset}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Làm mới
            </button>
          </div>
        </div>

        {/* Solution Display */}
        {solution && (
          <div className={`rounded-2xl shadow-xl p-8 ${
            solution.type === 'no-real-root' || solution.type === 'no-solution'
              ? 'bg-red-50 border-2 border-red-200'
              : solution.type === 'infinite'
              ? 'bg-yellow-50 border-2 border-yellow-200'
              : 'bg-green-50 border-2 border-green-200'
          } animate-fade-in`}>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Kết quả
            </h2>
            
            <div className="space-y-3">
              <p className="text-gray-700 text-lg">
                {solution.message}
              </p>

              {solution.type === 'two-roots' && (
                <div className="mt-4 space-y-2 bg-white p-4 rounded-lg">
                  <p className="text-lg">
                    <span className="font-semibold text-blue-600">x₁ =</span>{' '}
                    <span className="font-mono text-gray-800">{solution.x1?.toFixed(4)}</span>
                  </p>
                  <p className="text-lg">
                    <span className="font-semibold text-blue-600">x₂ =</span>{' '}
                    <span className="font-mono text-gray-800">{solution.x2?.toFixed(4)}</span>
                  </p>
                </div>
              )}

              {(solution.type === 'one-root' || solution.type === 'linear') && (
                <div className="mt-4 bg-white p-4 rounded-lg">
                  <p className="text-lg">
                    <span className="font-semibold text-blue-600">x =</span>{' '}
                    <span className="font-mono text-gray-800">{solution.x1?.toFixed(4)}</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Info Card */}
        <div className="mt-6 bg-white/50 backdrop-blur-sm rounded-xl p-6">
          <h3 className="font-semibold text-gray-800 mb-3">📚 Công thức giải:</h3>
          <div className="text-gray-600 space-y-2 text-sm">
            <p>• Tính delta: Δ = b² - 4ac</p>
            <p>• Nếu Δ &lt; 0: Phương trình vô nghiệm thực</p>
            <p>• Nếu Δ = 0: Phương trình có nghiệm kép x = -b / 2a</p>
            <p>• Nếu Δ &gt; 0: Phương trình có 2 nghiệm phân biệt:</p>
            <p className="ml-4">x₁ = (-b + √Δ) / 2a</p>
            <p className="ml-4">x₂ = (-b - √Δ) / 2a</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
