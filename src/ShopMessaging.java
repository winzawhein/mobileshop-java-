package com.phoneyone.shop;
import com.google.firebase.messaging.*;
import android.app.*;
import android.content.*;
public class ShopMessaging extends FirebaseMessagingService {
 @Override public void onMessageReceived(RemoteMessage message){
  String owner=message.getData().get("owner");
  if(owner==null||!owner.equals(getSharedPreferences("push",0).getString("account","")))return;
  NotificationManager nm=getSystemService(NotificationManager.class);
  nm.createNotificationChannel(new NotificationChannel("shop","ဆိုင်အသိပေးစာ",NotificationManager.IMPORTANCE_HIGH));
  Intent i=new Intent(this,MainActivity.class).putExtra("inbox",message.getData().get("id")).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
  PendingIntent tap=PendingIntent.getActivity(this,java.util.Objects.hashCode(message.getData().get("id")),i,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT);
  nm.notify((int)System.currentTimeMillis(),new Notification.Builder(this,"shop").setSmallIcon(android.R.drawable.ic_dialog_info)
    .setContentTitle("FAST FIX").setContentText("ဆိုင်အသိပေးစာအသစ် ရောက်ရှိနေပါသည်။").setAutoCancel(true).setContentIntent(tap).build());
 }
}
