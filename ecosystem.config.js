module.exports = {
  apps: [
    {
      name: "compreface",
      cwd: "/home/aiserver/LABS/FACE-RECOGNITION/CompreFace",
      script: "docker",
      args: "compose up --remove-orphans",
      interpreter: "none",
      autorestart: true,
      restart_delay: 5000,
      kill_timeout: 30000,
    },
  ],
};
