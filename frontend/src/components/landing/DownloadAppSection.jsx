import { useEffect, useState } from 'react';
import { Download, Smartphone, Share, CheckCircle2 } from 'lucide-react';

function isRunningInstalled() {
  if (typeof window === 'undefined') return false;
  const standaloneMedia = window.matchMedia?.('(display-mode: standalone)')?.matches;
  const iosStandalone = window.navigator?.standalone === true;
  const twaReferrer = document.referrer?.startsWith('android-app://');
  return Boolean(standaloneMedia || iosStandalone || twaReferrer);
}

export default function DownloadAppSection() {
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    setInstalled(isRunningInstalled());
  }, []);

  if (installed) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium mb-4"
          style={{
            background: 'rgba(16,185,129,0.12)',
            border: '1px solid rgba(16,185,129,0.3)',
            color: '#34d399',
          }}
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span>Mobile App</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          Take Fytrova Everywhere
        </h2>
        <p className="text-sm sm:text-base text-gray-400">
          Install Fytrova on your phone for instant full-screen access, faster launches, and
          seamless Google Sign-In.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {/* Android APK Card */}
        <div
          className="rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          style={{
            background: 'linear-gradient(135deg, rgba(16,20,44,0.9) 0%, rgba(10,13,30,0.95) 100%)',
            border: '1px solid rgba(99,102,241,0.25)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
          }}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
              >
                <Download className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Android App (APK)</h3>
                <p className="text-xs text-gray-400">Direct install &bull; Package app.vercel.fytrova</p>
              </div>
            </div>

            <ol className="space-y-3 text-sm text-gray-300 mb-6">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Tap <strong>Download Android APK</strong> below to save{' '}
                  <code className="text-xs text-emerald-300">fytrova.apk</code>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Open the downloaded file from your notification bar or <strong>Files</strong> app.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  If prompted, allow <strong>Install unknown apps</strong> for your browser, then tap{' '}
                  <strong>Install</strong>.
                </span>
              </li>
            </ol>
          </div>

          <a
            href="/downloads/fytrova.apk"
            download="fytrova.apk"
            className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition-all hover:scale-[1.02] active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #10b981, #059669)',
              boxShadow: '0 8px 24px rgba(16,185,129,0.3)',
            }}
          >
            <Download className="h-4 w-4" />
            Download Android APK
          </a>
        </div>

        {/* iPhone Add to Home Screen Card */}
        <div
          className="rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          style={{
            background: 'linear-gradient(135deg, rgba(16,20,44,0.9) 0%, rgba(10,13,30,0.95) 100%)',
            border: '1px solid rgba(99,102,241,0.25)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
          }}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                style={{ background: 'linear-gradient(135deg, #6366f1, #7c3aed)' }}
              >
                <Share className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">iPhone &amp; iPad (iOS)</h3>
                <p className="text-xs text-gray-400">Add to Home Screen via Safari</p>
              </div>
            </div>

            <ol className="space-y-3 text-sm text-gray-300 mb-6">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  Open <strong>fytrova.vercel.app</strong> in <strong>Safari</strong> on your iPhone.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  Tap the <strong>Share</strong> icon (square with an upward arrow) at the bottom bar.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  Scroll down and tap <strong>Add to Home Screen</strong>, then tap{' '}
                  <strong>Add</strong>.
                </span>
              </li>
            </ol>
          </div>

          <div
            className="rounded-xl px-4 py-3 text-xs text-indigo-200/80 text-center"
            style={{
              background: 'rgba(99,102,241,0.12)',
              border: '1px solid rgba(99,102,241,0.25)',
            }}
          >
            Launches full-screen from your Home Screen just like a native app
          </div>
        </div>
      </div>
    </section>
  );
}
