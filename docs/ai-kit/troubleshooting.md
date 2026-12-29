---
sidebar_position: 7
---

# Troubleshooting

## Check the board

Run these read-only commands on the host.

```bash
systemctl is-active docker.service
sudo docker ps -a --filter name=mixtile-ai
sudo docker logs --tail 40 mixtile-ai
df -h /
if mountpoint -q /data; then df -h /data; fi
ls -l /dev/dri/
```

## Narrow down the problem

- If the container exited, check logs and disk space. After a normal reboot use `sudo docker start mixtile-ai`.
- If host inference fails, verify chip, runtime and driver versions, then run the [native example](native-sdk/README.md).
- For missing accelerators, check `ls -l /dev/pcie-rkep-*` and the host PCIe driver. See [RK1820 setup](rk1820.md).
- For OS installation, choose the correct board in the [Mixtile OS project](https://github.com/mixtile-rockchip/mixtile-os). Save models and user data first.
