param([int]$Port = 3004)

for ($i = 0; $i -lt 50; $i++) {
    $client = $null
    try {
        $client = New-Object System.Net.Sockets.TcpClient
        $async = $client.BeginConnect("127.0.0.1", $Port, $null, $null)
        if ($async.AsyncWaitHandle.WaitOne(200) -and $client.Connected) {
            $client.EndConnect($async)
            $client.Close()
            Start-Process "http://localhost:$Port/"
            exit 0
        }
    } catch {
    } finally {
        if ($null -ne $client) {
            $client.Dispose()
        }
    }
    Start-Sleep -Milliseconds 300
}
