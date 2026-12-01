# Build and test

```
cd design-tokens && npm run build && npm test      # tokens (any OS)
dotnet build Aorms.Ui/Aorms.Ui.csproj              # WinUI library (Windows)
dotnet run --project tools/Brand -- <outdir>       # brand art (Windows)
node tools/make-variants.mjs                       # theme variants
```

AORMS-Works keeps its own copy of `Aorms.Ui`; a change meant for it is made and built there too.
