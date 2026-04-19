import { useState } from 'react'

interface Solution {
  label: string
  value: number | string
  complex?: boolean
}

interface QuadraticResult {
  type: 'quadratic'
  a: number
  b: number
  c: number
  delta: number
  deltaSqrt: number
  solutions: Solution[]
  message: string
}

interface LinearResult {
  type: 'linear'
  message: string
  linearResult: {
    x?: number
    message?: string
  }
}

export default function App() {
  const [coefficients, setCoefficients] = useState({ a: '', b: '', c: '' })
  const [result, setResult] = useState<QuadraticResult | LinearResult | null>(null)

  const formatEquation = () => {
    const { a, b, c } = coefficients
    const aNum = parseFloat(a)
    const bNum = parseFloat(b)
    const cNum = parseFloat(c)

    let equation = ''
    
    if (aNum !== 0) {
      equation += aNum === 1 ? 'x²' : aNum === -1 ? '-x²' : `${aNum}x²`
    }
    
    if (bNum !== 0) {
      if (bNum > 0 && equation) equation += ' + '
      if (bNum < 0 && equation) equation += ' - '
      equation += Math.abs(bNum) === 1 ? 'x' : `${Math.abs(bNum)}x`
    }
    
    if (cNum !== 0 || (!aNum && !bNum)) {
      if (cNum > 0 && equation) equation += ' + '
      if (cNum < 0 && equation) equation += ' - '
      equation += Math.abs(cNum)
    }
    
    if (!equation) equation = '0'
    equation += ' = 0'
    
    return equation
  }

  const solveQuadratic = () => {
    const { a, b, c } = coefficients
    const aNum = parseFloat(a)
    const bNum = parseFloat(b)
    const cNum = parseFloat(c)

    if (aNum === 0) {
      setResult({
        type: 'linear',
        message: 'Không phải phương trình bậc 2 vì a = 0. Đây là phương trình bậc nhất.',
        linearResult: bNum !== 0 ? { x: -cNum / bNum } : { message: cNum === 0 ? 'Vô số nghiệm' : 'Vô nghiệm' }
      })
      return
    }

    const delta = bNum * bNum - 4 * aNum * cNum
    const solution: QuadraticResult = {
      type: 'quadratic',
      a: aNum,
      b: bNum,
      c: cNum,
      delta: delta,
      deltaSqrt: Math.sqrt(Math.abs(delta)),
      solutions: [],
      message: ''
    }

    if (delta > 0) {
      const x1 = (-bNum + Math.sqrt(delta)) / (2 * aNum)
      const x2 = (-bNum - Math.sqrt(delta)) / (2 * aNum)
      solution.solutions = [
        { label: 'x₁', value: x1 },
        { label: 'x₂', value: x2 }
      ]
      solution.message = 'Δ > 0: Phương trình có 2 nghiệm phân biệt'
    } else if (delta === 0) {
      const x = -bNum / (2 * aNum)
      solution.solutions = [{ label: 'x', value: x }]
      solution.message = 'Δ = 0: Phương trình có nghiệm kép'
    } else {
      const realPart = (-bNum / (2 * aNum)).toFixed(4)
      const imagPartNum = Math.sqrt(Math.abs(delta)) / (2 * aNum)
      solution.solutions = [
        { label: 'x₁', value: `${realPart} + ${Math.abs(imagPartNum).toFixed(4)}i`, complex: true },
        { label: 'x₂', value: `${realPart} - ${Math.abs(imagPartNum).toFixed(4)}i`, complex: true }
      ]
      solution.message = 'Δ < 0: Phương trình có 2 nghiệm phức'
    }

    setResult(solution)
  }

  const reset = () => {
    setCoefficients({ a: '', b: '', c: '' })
    setResult(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
      {/* Header */}
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 shadow-xl shadow-purple-200 mb-6 animate-pulse-slow">
            <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M4 20h16" strokeLinecap="round"/>
              <path d="M4 16c0-4 4-8 8-8s8 4 8 8" strokeLinecap="round"/>
              <path d="M7 12a5 5 0 0 1 5-5 5 5 0 0 1 5 5" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent mb-3">
            Giải Phương Trình Bậc 2
          </h1>
          <p className="text-lg text-slate-600 max-w-md mx-auto">
            Nhập các hệ số để giải phương trình <span className="font-mono font-bold text-purple-600">ax² + bx + c = 0</span>
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-purple-100 p-8 border border-white/50">
          {/* Input Section */}
          <div className="mb-8">
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-4 text-center">
              Nhập các hệ số
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {/* Coefficient A */}
              <div className="relative group">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold px-3 py-0.5 rounded-full shadow-sm">
                  a
                </div>
                <input
                  type="number"
                  step="any"
                  placeholder="1"
                  value={coefficients.a}
                  onChange={(e) => setCoefficients({ ...coefficients, a: e.target.value })}
                  className="w-24 h-16 text-2xl font-bold text-center bg-gradient-to-br from-rose-50 to-pink-50 border-2 border-rose-200 rounded-2xl focus:outline-none focus:border-rose-400 focus:ring-4 focus:ring-rose-100 transition-all duration-300 placeholder:text-rose-300 text-rose-600"
                />
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-xs text-slate-400">x²</div>
              </div>

              {/* Plus sign */}
              <div className="text-3xl font-bold text-slate-300 mt-4">+</div>

              {/* Coefficient B */}
              <div className="relative group">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-0.5 rounded-full shadow-sm">
                  b
                </div>
                <input
                  type="number"
                  step="any"
                  placeholder="0"
                  value={coefficients.b}
                  onChange={(e) => setCoefficients({ ...coefficients, b: e.target.value })}
                  className="w-24 h-16 text-2xl font-bold text-center bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all duration-300 placeholder:text-amber-300 text-amber-600"
                />
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-xs text-slate-400">x</div>
              </div>

              {/* Plus sign */}
              <div className="text-3xl font-bold text-slate-300 mt-4">+</div>

              {/* Coefficient C */}
              <div className="relative group">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold px-3 py-0.5 rounded-full shadow-sm">
                  c
                </div>
                <input
                  type="number"
                  step="any"
                  placeholder="0"
                  value={coefficients.c}
                  onChange={(e) => setCoefficients({ ...coefficients, c: e.target.value })}
                  className="w-24 h-16 text-2xl font-bold text-center bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 placeholder:text-emerald-300 text-emerald-600"
                />
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-xs text-slate-400"></div>
              </div>

              {/* Equals sign */}
              <div className="text-3xl font-bold text-slate-300 mt-4">=</div>

              {/* Zero */}
              <div className="w-16 h-16 flex items-center justify-center text-2xl font-bold bg-slate-100 rounded-2xl text-slate-400 mt-4">
                0
              </div>
            </div>

            {/* Display current equation */}
            {coefficients.a !== '' || coefficients.b !== '' || coefficients.c !== '' ? (
              <div className="mt-6 p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl border border-slate-200">
                <div className="text-sm text-slate-500 mb-1">Phương trình hiện tại:</div>
                <div className="font-mono text-lg font-bold text-slate-700">
                  {formatEquation()}
                </div>
              </div>
            ) : null}

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={solveQuadratic}
                disabled={!coefficients.a}
                className="flex-1 py-4 px-6 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 text-white font-bold text-lg rounded-2xl shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Giải Ngay
              </button>
              <button
                onClick={reset}
                className="py-4 px-6 bg-slate-100 text-slate-600 font-bold text-lg rounded-2xl hover:bg-slate-200 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Làm Mới
              </button>
            </div>
          </div>

          {/* Result Section */}
          {result && (
            <div className="animate-fade-in-up">
              {/* Status Banner */}
              <div className={`p-4 rounded-2xl mb-6 ${
                result.type === 'quadratic' && result.delta > 0 ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200' :
                result.type === 'quadratic' && result.delta === 0 ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200' :
                result.type === 'quadratic' && result.delta < 0 ? 'bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200' :
                'bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200'
              }`}>
                <div className="flex items-center gap-3">
                  {result.type === 'quadratic' && result.delta > 0 ? (
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  ) : result.type === 'quadratic' && result.delta === 0 ? (
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  ) : result.type === 'quadratic' && result.delta < 0 ? (
                    <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  ) : (
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-slate-800 text-lg">{result.message}</div>
                  </div>
                </div>
              </div>

              {/* Linear equation result */}
              {result.type === 'linear' && (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
                  <div className="text-center">
                    {result.linearResult.message ? (
                      <div className="text-2xl font-bold text-purple-600">{result.linearResult.message}</div>
                    ) : (
                      <div>
                        <div className="text-slate-500 mb-2">Nghiệm là:</div>
                        <div className="text-3xl font-bold text-purple-600">
                          x = {result.linearResult.x?.toFixed(4)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Quadratic equation steps */}
              {result.type === 'quadratic' && (
                <div className="space-y-4">
                  {/* Step 1: Delta Calculation */}
                  <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl p-5 border border-slate-200">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-slate-500 to-slate-600 rounded-lg flex items-center justify-center text-white font-bold">1</div>
                      <div className="font-bold text-slate-700">Tính discriminant (Δ)</div>
                    </div>
                    <div className="ml-10 space-y-2 font-mono text-lg">
                      <div className="text-slate-600">
                        Δ = b² - 4ac
                      </div>
                      <div className="text-slate-600">
                        Δ = ({result.b})² - 4 × ({result.a}) × ({result.c})
                      </div>
                      <div className="text-slate-600">
                        Δ = {(result.b * result.b).toFixed(2)} - {(4 * result.a * result.c).toFixed(2)}
                      </div>
                      <div className={`font-bold ${result.delta > 0 ? 'text-green-600' : result.delta === 0 ? 'text-blue-600' : 'text-amber-600'}`}>
                        Δ = {result.delta.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Solutions */}
                  <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl p-5 border-2 border-violet-200">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">2</div>
                      <div className="font-bold text-slate-700">Áp dụng công thức nghiệm</div>
                    </div>
                    <div className="ml-10 space-y-2 font-mono text-lg text-slate-600 mb-4">
                      <div>x = (-b ± √Δ) / (2a)</div>
                    </div>

                    {/* Results Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {result.solutions.map((sol: any, idx: number) => (
                        <div
                          key={idx}
                          className="bg-white rounded-2xl p-4 border-2 border-violet-200 shadow-lg hover:shadow-xl transition-shadow"
                        >
                          <div className="text-center">
                            <div className="text-sm text-slate-500 mb-2">Nghiệm {sol.label}</div>
                            {!sol.complex ? (
                              <div className="text-2xl font-bold text-purple-600">
                                {typeof sol.value === 'number' ? sol.value.toFixed(4) : sol.value}
                              </div>
                            ) : (
                              <div className="text-xl font-bold text-amber-600">
                                {sol.value}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verification */}
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-5 border border-emerald-200">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold">✓</div>
                      <div className="font-bold text-slate-700">Kiểm tra nghiệm</div>
                    </div>
                    <div className="ml-10 text-sm text-slate-600">
                      <div>Thay các nghiệm vào phương trình ax² + bx + c = 0 để kiểm tra kết quả!</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Help Section */}
          {!result && (
            <div className="mt-8 pt-6 border-t border-slate-200">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-full border border-amber-200 text-amber-700 text-sm font-medium">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Mẹo: Nhập a=1, b=-5, c=6 để thử nghiệm
                </div>
              </div>

              {/* Formulas */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-4 text-center border border-rose-200">
                  <div className="text-xs text-rose-500 font-semibold mb-1">Δ {'>'} 0</div>
                  <div className="text-sm text-slate-600">2 nghiệm phân biệt</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 text-center border border-blue-200">
                  <div className="text-xs text-blue-500 font-semibold mb-1">Δ = 0</div>
                  <div className="text-sm text-slate-600">Nghiệm kép</div>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-4 text-center border border-amber-200">
                  <div className="text-xs text-amber-500 font-semibold mb-1">Δ {'<'} 0</div>
                  <div className="text-sm text-slate-600">Nghiệm phức</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-slate-400 text-sm">
          <p>🧮 Ứng dụng giải phương trình bậc 2 - Dễ sử dụng & Chính xác</p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}