package io.github.hamzabenazouz.englishheroes.app;

import android.content.Intent;
import android.os.Bundle;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.PluginHandle;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(EnglishHeroesPlugin.class);
        super.onCreate(savedInstanceState);
        handleShare(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        handleShare(intent);
    }

    private void handleShare(Intent intent) {
        if (!EnglishHeroesPlugin.receiveShare(this, intent)) return;
        // évite de retraiter le même partage après une rotation
        intent.setAction(Intent.ACTION_MAIN);
        if (bridge == null) return;
        PluginHandle h = bridge.getPlugin("EnglishHeroes");
        if (h != null && h.getInstance() instanceof EnglishHeroesPlugin) {
            ((EnglishHeroesPlugin) h.getInstance()).notifyShared();
        }
    }
}
