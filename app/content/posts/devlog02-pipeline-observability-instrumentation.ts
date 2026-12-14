import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog02-pipeline-observability-instrumentation",
  title: "DevLog #02 – Instrumentando Observabilidade: Traces, Logs e Métricas",
  category: "DevLog",
  description:
    "DevLog #02 do Order Pipeline: os três pilares da observabilidade na prática — traces distribuídos, logs estruturados e métricas, com instrumentação em C#/.NET.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-01-13",
  tags: ["observabilidade", "opentelemetry", "jaeger", "serilog", "prometheus"],
  series: "pipeline",
  content: `<h2>Os Três Pilares da Observabilidade</h2>
<p>Observabilidade é mais do que monitoramento. Está baseada em <strong>três pilares fundamentais</strong>:</p>
<ol>
<li><strong>Traces Distribuídos</strong> - Rastreiam uma requisição através de todos os serviços</li>
<li><strong>Logs Estruturados</strong> - Fornecem contexto detalhado dos eventos</li>
<li><strong>Métricas</strong> - Agregam dados quantitativos sobre o sistema</li>
</ol>
<h2>1. Traces Distribuídos com Jaeger</h2>
<p>Implementaremos traces distribuídos usando <strong>Jaeger</strong> integrado ao .NET via OpenTelemetry.</p>
<pre><code class="language-csharp">
// Configuração do TracerProvider
var tracerProvider = new TracerProviderBuilder()
    .AddAspNetCoreInstrumentation()
    .AddHttpClientInstrumentation()
    .AddOtlpExporter(opt =&gt; {
        opt.Endpoint = new Uri("http://jaeger:4317");
    })
    .Build();
</code></pre>
<h2>2. Logs Estruturados com Serilog</h2>
<p>Utilizaremos <strong>Serilog</strong> para estruturar os logs com contexto importante.</p>
<pre><code class="language-csharp">
Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Information()
    .WriteTo.Console(new RenderedCompactJsonFormatter())
    .WriteTo.ApplicationInsights(new TelemetryClient(), TelemetryConverter.Events)
    .CreateLogger();
</code></pre>
<h2>3. Métricas com Prometheus</h2>
<p>Coletaremos métricas usando <strong>OpenTelemetry Metrics API</strong> e exportando para Prometheus.</p>
<pre><code class="language-csharp">
var meter = new Meter("OrderPipeline.Metrics");
var orderCounter = meter.CreateCounter&lt;long&gt;(
    "orders.created",
    unit: "{order}",
    description: "Número de pedidos criados"
);
</code></pre>
<h2>Beneficiando-se da Observabilidade</h2>
<p>Com esses três pilares implementados, conseguimos:</p>
<ul>
<li>🔍 Investigar laços de desempenho em produção</li>
<li>📄 Entender o contexto completo de cada erro</li>
<li>📈 Monitorar tendências de desempenho ao longo do tempo</li>
<li>🚨 Alertar sobre anomalias rapidamente</li>
</ul>
<h2>Próximos Passos</h2>
<p>No próximo post, exploraremos padrões de <strong>resiliência</strong> como Retry e Circuit Breaker.</p>`,
}
